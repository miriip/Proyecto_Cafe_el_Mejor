using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProyectoDeIngEnSoftware.Migrations
{
    /// <inheritdoc />
    public partial class Stock : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<bool>(
                name: "Estado",
                table: "Factura",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<int>(
                name: "IdProduct",
                table: "DetallesFactura",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "Id_numeroFactura",
                table: "DetallesFactura",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateTable(
                name: "Cobranzas",
                columns: table => new
                {
                    IdCobranza = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Id_numeroFactura = table.Column<int>(type: "int", nullable: false),
                    Monto = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Descripcion = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Cobranzas", x => x.IdCobranza);
                    table.ForeignKey(
                        name: "FK_Cobranzas_Factura_Id_numeroFactura",
                        column: x => x.Id_numeroFactura,
                        principalTable: "Factura",
                        principalColumn: "Id_numeroFactura",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_DetallesFactura_Id_numeroFactura",
                table: "DetallesFactura",
                column: "Id_numeroFactura");

            migrationBuilder.CreateIndex(
                name: "IX_DetallesFactura_IdProduct",
                table: "DetallesFactura",
                column: "IdProduct");

            migrationBuilder.CreateIndex(
                name: "IX_Cobranzas_Id_numeroFactura",
                table: "Cobranzas",
                column: "Id_numeroFactura");

            migrationBuilder.AddForeignKey(
                name: "FK_DetallesFactura_Factura_Id_numeroFactura",
                table: "DetallesFactura",
                column: "Id_numeroFactura",
                principalTable: "Factura",
                principalColumn: "Id_numeroFactura",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_DetallesFactura_Productos_IdProduct",
                table: "DetallesFactura",
                column: "IdProduct",
                principalTable: "Productos",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_DetallesFactura_Factura_Id_numeroFactura",
                table: "DetallesFactura");

            migrationBuilder.DropForeignKey(
                name: "FK_DetallesFactura_Productos_IdProduct",
                table: "DetallesFactura");

            migrationBuilder.DropTable(
                name: "Cobranzas");

            migrationBuilder.DropIndex(
                name: "IX_DetallesFactura_Id_numeroFactura",
                table: "DetallesFactura");

            migrationBuilder.DropIndex(
                name: "IX_DetallesFactura_IdProduct",
                table: "DetallesFactura");

            migrationBuilder.DropColumn(
                name: "Estado",
                table: "Factura");

            migrationBuilder.DropColumn(
                name: "IdProduct",
                table: "DetallesFactura");

            migrationBuilder.DropColumn(
                name: "Id_numeroFactura",
                table: "DetallesFactura");
        }
    }
}
