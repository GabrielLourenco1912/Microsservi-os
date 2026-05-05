class CreateProducts < ActiveRecord::Migration[8.1]
  def change
    create_table :products do |t|
      t.string :uuid, limit: 36
      t.string :name
      t.string :sku
      t.decimal :price, precision: 10, scale: 2
      t.integer :quantity

      t.timestamps
    end

    add_index :products, :uuid, unique: true
  end
end