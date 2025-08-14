using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProyectoDeIngEnSoftware.Migrations
{
    /// <inheritdoc />
    public partial class Orden : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "id_producto",
                table: "DetallesFactura");

            migrationBuilder.CreateTable(
                name: "Compras",
                columns: table => new
                {
                    IdOrdenDeCompra = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    direccion = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ciudad = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    fecha = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    cantidad = table.Column<int>(type: "int", nullable: false),
                    subtotal = table.Column<float>(type: "real", nullable: false),
                    IdProveedor = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Compras", x => x.IdOrdenDeCompra);
                    table.ForeignKey(
                        name: "FK_Compras_Proveedor_IdProveedor",
                        column: x => x.IdProveedor,
                        principalTable: "Proveedor",
                        principalColumn: "IdProveedor",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "DetallesCompra",
                columns: table => new
                {
                    id_detalle_compra = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    cantidad = table.Column<int>(type: "int", nullable: false),
                    precio_unitario = table.Column<double>(type: "float", nullable: false),
                    IdOrdenDeCompra = table.Column<int>(type: "int", nullable: false),
                    IdProduct = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DetallesCompra", x => x.id_detalle_compra);
                    table.ForeignKey(
                        name: "FK_DetallesCompra_Compras_IdOrdenDeCompra",
                        column: x => x.IdOrdenDeCompra,
                        principalTable: "Compras",
                        principalColumn: "IdOrdenDeCompra",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_DetallesCompra_Productos_IdProduct",
                        column: x => x.IdProduct,
                        principalTable: "Productos",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Compras_IdProveedor",
                table: "Compras",
                column: "IdProveedor");

            migrationBuilder.CreateIndex(
                name: "IX_DetallesCompra_IdOrdenDeCompra",
                table: "DetallesCompra",
                column: "IdOrdenDeCompra");

            migrationBuilder.CreateIndex(
                name: "IX_DetallesCompra_IdProduct",
                table: "DetallesCompra",
                column: "IdProduct");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "DetallesCompra");

            migrationBuilder.DropTable(
                name: "Compras");

            migrationBuilder.AddColumn<int>(
                name: "id_producto",
                table: "DetallesFactura",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }
    }
}
