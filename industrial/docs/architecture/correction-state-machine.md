# 更正文件状态机与测试矩阵（P0-03）

> 本文是 P0-03 要求的「状态机文档」。另一份证据是候选提交上由 `database-evidence`
> 工作流发出的 `artifacts/multi-target-result.json`（`headSha` 必须等于候选 SHA）。
> 两者齐备前 P0-03 不得标记为关闭。
>
> 书面决策：同路径新内容采用**同路径替换**；成功的业务日期在发现更正后**自动重开**并**留痕**。
> 不追加版本、不生成差异记录、不做双写。

## 1. 五个产品决定

对应 `industrial/docs/reviews/production-convergence-review-2026-12-05.md` §4.2：

1. **内容变化 = 新文件身份；同一路径的新身份采用替换，不追加版本。**
   身份是 `SourceID|完整路径|小写 SHA256`（无长度）。同内容重放命中已有身份，直接幂等返回。
2. **replace 模式在同一事务内处理旧行、登记与审计**：按稳定 `file_key` 删除该路径所有旧版本的数据行，
   删除旧版本登记行，把保留的登记行迁移到新 `file_id`（记录数随后更新）。文件登记表与目标表
   的变更在一个事务里，失败整体回滚。SQL Server 以事务级 `sp_getapplock` 按 `(source, date, path)`
   串行化，避免 `UPDLOCK/HOLDLOCK` 的范围锁把不同路径的并发写入锁死。
3. **归档保留原件**：归档是独立的 `IArchiveSink` 交付，按文件身份做幂等归档；替换目标数据不反向
   删除已归档的原件。
4. **已成功的业务日期发现更正后自动重开**：`CollectionDates` 从 `Succeeded` 回到 `Pending`，
   写入一条有界的 `CollectionDateCorrections`（`Detected → Reprocessing → Reprocessed / RetryRequired`），
   由正常调度路径重新采集，不引入第二套执行引擎。
5. **追溯与批准**：审计行记录业务日期、资源、相对路径、更正前后身份、发现时间、关联运行；
    immutable snapshot 保存原件。批准方式就是本文件的书面决策（候选提交冻结），现场运行不需要
   逐次人工批准。

## 2. 状态机

### 2.1 业务日期（`CollectionDates` / `CollectionDateCorrections`）

```
Succeeded ──探测到同路径新身份──> Pending  +  Correction(Detected)
                                      │
                                      ├─调度领取─> Correction(Reprocessing)
                                      │                 │
                                      │                 ├─成功─> Correction(Reprocessed) + 日期 Succeeded
                                      │                 └─失败─> Correction(RetryRequired) + 日期 Failed
                                      └─重试─> Pending（可再次领取，无次数上限）

NoData ──迟到文件探测命中──> Pending ─> 正常采集
Maintenance ──重开──> Pending
```

规则：自动运行不得用显式 `businessDate`；成功日期不被普通补采覆盖；每一次重开都有审计行，
审计表有界（最多 100 条，读取上限 500），不把运行时 Fiber 表或运行派生态持久化。

### 2.2 交付（`FileDeliveries`）

```
Pending ──TryClaim（token + lease）──> InProgress ──心跳续租──> InProgress
                                          ├─Complete──> Succeeded
                                          ├─失败──> Failed（可重试）
                                          ├─中断─> Interrupted（下次启动恢复）
                                          └─租约丢失/被抢占─> Contested（ fencing 拒绝旧 token）
```

规则：一个文件对一个目标只有一条 delivery；心跳用账本自己的 `RenewDeliveryLeaseAsync`，
失败的续租会取消操作并记为交付失败；重试按 `(file, target)` 幂等，不重放已成功的其他目标。

### 2.3 目标数据结构（五种后端一致）

- `append`：按 `(source_id, collection_date, file_id)` 登记，稳定 `file_key`；重复写入 0 行。
- `replace`：按 `(source, date, path)` 找到保留的 `file_key`；同一事务删除该路径旧行的登记与数据，
  把保留登记行迁移到新内容；SQL Server 额外有 `(source, date, path_key)` 窄索引与路径级应用锁。
- 事务失败整体回滚，目标保持原样（`AFailedReplaceDeliveryLeavesTheTargetExactlyAsItWas`）。

## 3. 测试矩阵（六个必须覆盖的场景）

| 场景 | 固化用例 |
|---|---|
| 同内容重放 | `SqlServerSinkIsIdempotentAgainstARealServer`、`MySqlSinkIsIdempotentAgainstARealServer`、`OracleSinkIsIdempotentAgainstARealServer`、`PostgreSqlSinkIsIdempotentAgainstARealServer`、`SqliteSinkWritesMultipleBatchesAndReplaysIdempotently`、`FullCollectionIsIdempotentAndLedgerTracksEachTarget` |
| 同路径新内容 | `SqlServerReplaceCleansEarlierPathVersionsWhenCurrentIdentityAlreadyExists`、`MySqlReplaceCleansEarlierPathVersionsWhenCurrentIdentityAlreadyExists`、`SqliteSinkDuplicateTests.ReplaceModeReplacesEarlierContentAtTheSameSourcePath`、`ReplaceModeCleansEarlierPathVersionsWhenCurrentIdentityAlreadyExists`、`SqlServerConcurrentReplaceStaysUniqueAndRewritesEachFile`、`AFailedReplaceDeliveryLeavesTheTargetExactlyAsItWas`、`ReplaceWithAColumnAppearingMidFileStillDeliversEveryRow` |
| 迟到文件 | `NoDataDateCanBeReclaimedAndCompletedWhenTheLateFileArrives`、`LateFileInDatedDirectoryIsDiscoveredThroughTheRealSourcePath`、`BindingLateProbeDaysBoundsNoDataReprobe` |
| 手工更正 | `ReopeningASucceededDaySaysSoInsteadOfPretending`、`MaintenanceDateIsAuditableAndCanBeReopened`、`ManualRunLookbackDaysControlsPlannedBusinessDates`、`ManualHistoryRangeRunsInResumableChunksAcrossLongOutages` |
| 部分目标失败 | `MultiTargetPartialFailureRetriesOnlyTheFailedRealDatabase`、`SingleDeliveryRetryDoesNotCommitTheWholeSinkNodeAsComplete`、`RetryRunnerOnlyRetriesFailedTargets`、`FanOutRetryDeliversOnlyTheFailedBranchWithoutDuplicatingTheHealthyOne`、`TargetIdRetryDrainsFailedDeliveriesAcrossInstances` |
| 崩溃恢复 | `TwoTargetMidWriteCrashResumesAndRetriesOnlyTheIncompleteTarget`、`RetryThatCrashesAgainIsRecoveredByTheNextStart`、`RealProcessKillRecoversOnlyTheIncompleteDelivery`、`StartupRecoveryReleasesEvenAnUnexpiredAbandonedClaim` |
| 成功日期自动重开与审计 | `CorrectedSucceededDateReopensWithDurableAuditAndRunOutcome`、`ScheduledCorrectionReopensDateAuditsAndReplacesTargetRows` |

## 4. 证据边界

- 本机临时容器通过不能替代 CI 证据；P0-03 的故障注入报告必须由 `database-evidence` 工作流在
  候选提交上发出并逐字提交。
- Oracle 两项 replace 回归依赖 `GOCORDIS_ORACLE_CONNECTION`；夹具已补 `fileTable`，
  但仍需在真实 Oracle 上重跑。
- `industrial/tests/Industrial.Database.Tests` 不在 `Industrial.slnx` 中，CI/本机验证前必须显式构建。
