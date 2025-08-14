using ProyectoDeIngEnSoftware.Models;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Threading;

namespace ProyectoDeIngEnSoftware.Models;

public partial class DbpruebaContext : DbContext
{
    public DbpruebaContext()
    {
    }

    public DbpruebaContext(DbContextOptions<DbpruebaContext> options)
        : base(options)
    {
    }

    public DbSet<DetalleFactura> DetallesFactura { get; set; }
    public DbSet<Cliente> Clientes { get; set; }
    public virtual DbSet<Usuario> Usuarios { get; set; }
    public virtual DbSet<Proveedor> Proveedores { get; set; }
    public DbSet<ProyectoDeIngEnSoftware.Models.Producto> Productos { get; set; }
    public virtual DbSet<Factura> Facturas { get; set; }
    public DbSet<Cobranza> Cobranzas { get; set; }
    public DbSet<DetalleOrdenCompra> DetallesCompra { get; set; }
    public virtual DbSet<OrdenDeCompra> Compras { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder) { }


    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Usuario>(entity =>
        {
            entity.HasKey(e => e.IdUsuario).HasName("PK_Usuario");

            entity.ToTable("Usuario");

            entity.Property(e => e.Clave)
                .HasMaxLength(255)
                .IsUnicode(false);

            entity.Property(e => e.NombreUsuario)
                .HasMaxLength(20)
                .IsUnicode(false);

            entity.Property(e => e.dni)
                .HasMaxLength(200)
                .IsUnicode(false);

            entity.Property(e => e.Rol) // ← Agregado para incluir roles
                .HasMaxLength(20)
                .IsUnicode(false);
        });

        modelBuilder.Entity<Proveedor>(entity =>
        {
            entity.HasKey(e => e.IdProveedor).HasName("PK_Proveedor");

            entity.ToTable("Proveedor");

            entity.Property(e => e.Cuit)
                .IsUnicode(false);

            entity.Property(e => e.Direccion)
                .HasMaxLength(255)
                .IsUnicode(false);

            entity.Property(e => e.Correo)
                .HasMaxLength(255)
                .IsUnicode(false);

            entity.Property(e => e.Localidad) 
                .HasMaxLength(255)
                .IsUnicode(false);
        });

        modelBuilder.Entity<Producto>().HasKey(p => p.Id);

        modelBuilder.Entity<Cliente>().HasKey(c => c.ClienteId); // Clave primaria explícita

        modelBuilder.Entity<DetalleOrdenCompra>().HasKey(c => c.id_detalle_compra);

        modelBuilder.Entity<OrdenDeCompra>().HasKey(c => c.IdOrdenDeCompra);

        modelBuilder.Entity<Cobranza>(entity =>
        {
            entity.HasKey(c => c.IdCobranza);

            entity.HasOne(c => c.Factura)
                .WithMany(f => f.Cobranzas)
                .HasForeignKey(c => c.Id_numeroFactura);

            entity.Property(c => c.Monto)
            .HasColumnType("decimal(18,2)");
        });


        modelBuilder.Entity<DetalleFactura>(entity =>
        {
            entity.HasKey(d => d.id_detalle_factura);

            entity.HasOne(d => d.Factura)
                .WithMany(f => f.Detalles)
                .HasForeignKey(d => d.Id_numeroFactura);

            entity.HasOne(d => d.Producto)
                .WithMany(p => p.Detalles)
                .HasForeignKey(d => d.IdProduct);
        });

        modelBuilder.Entity<Factura>(entity =>
        {
            entity.HasKey(e => e.Id_numeroFactura).HasName("PK_Factura");

            entity.ToTable("Factura");

            entity.Property(e => e.Metodo_pago)
                .HasMaxLength(255)
                .IsUnicode(false);

            entity.Property(e => e.CantidadProduct);


            entity.Property(e => e.Iva);


            entity.Property(e => e.Fecha_emision) // ← Agregado para incluir roles
                .HasMaxLength(255)
                .IsUnicode(false);

            entity.Property(e => e.Precio_total);// ← Agregado para incluir roles


            entity.Property(e => e.ClienteId);

            //Relación entre Factura y Cliente
            entity.HasOne(f => f.Cliente)
                .WithMany(c => c.Factura)
                .HasForeignKey(f => f.ClienteId)
                .OnDelete(DeleteBehavior.Cascade);
        });


        OnModelCreatingPartial(modelBuilder);
    }


    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
