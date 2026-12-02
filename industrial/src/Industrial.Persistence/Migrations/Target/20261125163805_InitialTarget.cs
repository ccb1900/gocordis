using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Industrial.Persistence.Migrations.Target
{
    /// <inheritdoc />
    public partial class InitialTarget : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "records",
                columns: table => new
                {
                    source_id = table.Column<string>(type: "TEXT", nullable: false),
                    collection_date = table.Column<DateOnly>(type: "TEXT", nullable: false),
                    file_id = table.Column<string>(type: "TEXT", nullable: false),
                    row_number = table.Column<long>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_records", x => new
                    {
                        x.source_id, x.collection_date, x.file_id, x.row_number,
                    });
                });

            migrationBuilder.CreateIndex(
                name: "IX_records_collection_date",
                table: "records",
                column: "collection_date");

            migrationBuilder.CreateIndex(
                name: "IX_records_file_id",
                table: "records",
                column: "file_id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Records");
        }
    }
}
