using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProyectoDeIngEnSoftware.Migrations
{
    /// <inheritdoc />
    public partial class ProveedorActualizado : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Cuil",
                table: "Proveedor",
                newName: "Cuit");

            migrationBuilder.AddColumn<string>(
                name: "Nombre",
                table: "Proveedor",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Nombre",
                table: "Proveedor");

            migrationBuilder.RenameColumn(
                name: "Cuit",
                table: "Proveedor",
                newName: "Cuil");
        }
    }
}
