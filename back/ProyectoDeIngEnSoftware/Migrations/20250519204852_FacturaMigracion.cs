using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProyectoDeIngEnSoftware.Migrations
{
    /// <inheritdoc />
    public partial class FacturaMigracion : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Factura",
                columns: table => new
                {
                    Id_numeroFactura = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Id_Cliente = table.Column<int>(type: "int", unicode: false, maxLength: 200, nullable: false),
                    Fecha_emision = table.Column<string>(type: "varchar(255)", unicode: false, maxLength: 255, nullable: true),
                    Metodo_pago = table.Column<string>(type: "varchar(255)", unicode: false, maxLength: 255, nullable: true),
                    CantidadProduct = table.Column<int>(type: "int", nullable: false),
                    Precio_total = table.Column<float>(type: "real", nullable: false),
                    Iva = table.Column<float>(type: "real", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Factura", x => x.Id_numeroFactura);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Factura");
        }
    }
}
