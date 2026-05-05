puts "A limpar a base de dados de produtos..."
Product.destroy_all

puts "A criar produtos de teste para o WMS..."

products = [
  { name: "Scanner Zebra ZT411", sku: "SCN-ZEB-001", price: 4500.50, quantity: 12 },
  { name: "Terminal Portátil Honeywell", sku: "TRM-HON-002", price: 3200.00, quantity: 8 },
  { name: "Impressora Térmica Argox", sku: "IMP-ARG-003", price: 850.90, quantity: 25 },
  { name: "Palete de Madeira Padrão", sku: "PAL-MAD-004", price: 45.00, quantity: 500 },
  { name: "Empilhadora Elétrica Toyota", sku: "EMP-TOY-005", price: 85000.00, quantity: 3 },
  { name: "Rolo de Etiquetas Térmicas", sku: "SUP-ETQ-006", price: 12.50, quantity: 1000 },
  { name: "Leitor de Código de Barras Fixo", sku: "LIT-FIX-007", price: 1100.00, quantity: 20 },
  { name: "Cesto de Separação Plástico", sku: "CES-PLA-008", price: 22.30, quantity: 150 },
  { name: "Fita Adesiva Industrial", sku: "SUP-FIT-009", price: 5.40, quantity: 2000 },
  { name: "Estante de Aço Reforçada", sku: "EST-ACO-010", price: 1200.00, quantity: 45 },
  { name: "Colete Refletor de Segurança", sku: "EPI-COL-011", price: 15.00, quantity: 80 },
  { name: "Balança de Precisão Industrial", sku: "BAL-IND-012", price: 2100.75, quantity: 10 }
]

products.each do |dados|
  p = Product.create!(dados)
  puts "Produto criado: #{p.name} (UUID: #{p.uuid})"
end

puts "Seed finalizada com sucesso! #{Product.count} produtos disponíveis."