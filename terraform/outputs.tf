output "resource_group_name" {
  value = azurerm_resource_group.rg.name
}

output "postgres_server_name" {
  value = azurerm_postgresql_flexible_server.db.name
}

output "acr_name" {
  value = azurerm_container_registry.acr.name
}
