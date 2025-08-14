using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProyectoDeIngEnSoftware.Migrations
{
    /// <inheritdoc />
    public partial class tipoDeCuit : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<long>(
                name: "Cuit",
                table: "Proveedor",
                type: "bigint",
                unicode: false,
                nullable: false,
                oldClrType: typeof(int),
                oldType: "int",
                oldUnicode: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<int>(
                name: "Cuit",
                table: "Proveedor",
                type: "int",
                unicode: false,
                nullable: false,
                oldClrType: typeof(long),
                oldType: "bigint",
                oldUnicode: false);
        }
    }
}
