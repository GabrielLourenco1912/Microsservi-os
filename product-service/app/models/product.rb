class Product < ApplicationRecord
  before_create :set_uuid_v7

  validates :name, presence: { message: 'O nome do produto é obrigatório.' },
            length: { maximum: 255, message: 'O nome não pode ter mais de 255 caracteres.' }

  validates :sku, presence: { message: 'O código SKU é obrigatório.' },
            uniqueness: { message: 'Este SKU já está cadastrado em outro produto.' }

  validates :price, presence: { message: 'O preço é obrigatório.' },
            numericality: { greater_than_or_equal_to: 0, message: 'O preço não pode ser negativo.' }

  validates :quantity, presence: { message: 'A quantidade em estoque é obrigatória.' },
            numericality: { only_integer: true, greater_than_or_equal_to: 0, message: 'A quantidade deve ser um número inteiro válido.' }

  def as_json(options = {})
      super(options.merge(except: [:id]))
  end

  private

  def set_uuid_v7
    self.uuid ||= UUID7.generate
  end

  def to_param
    uuid
  end
end
