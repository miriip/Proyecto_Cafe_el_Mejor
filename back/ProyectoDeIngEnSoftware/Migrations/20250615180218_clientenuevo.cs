using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProyectoDeIngEnSoftware.Migrations
{
    /// <inheritdoc />
    public partial class clientenuevo : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "direccion",
                table: "Clientes",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "dni",
                table: "Clientes",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "localidad",
                table: "Clientes",
                type: "nvarchar(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "direccion",
                table: "Clientes");

            migrationBuilder.DropColumn(
                name: "dni",
                table: "Clientes");

            migrationBuilder.DropColumn(
                name: "localidad",
                table: "Clientes");
        }
    }
}
