class ProductsController < ApplicationController
  before_action :set_product, only: %i[ show update destroy ]

  # GET /products
  def index
    @pagy, @products = pagy(:offset, Product.all, limit: 6)

    render json: {
      success: true,
      data: @products,
      meta: @pagy.data_hash
    }
  end

  # GET /products/1
  def show
    render json: { success: true, data: @product }
  end

  # POST /products
  def create
    @product = Product.new(product_params)

    @product.save!

    render json: { success: true, data: @product }, status: :created
  end

  # PATCH/PUT /products/1
  def update
    @product.update!(product_params)

    render json: { success: true, data: @product }, status: :ok
  end

  # DELETE /products/1
  def destroy
    @product.destroy!
    head :no_content
  end

  private

  def set_product
    @product = Product.find_by!(uuid: params[:id])
  end

  def product_params
    params.require(:product).permit(:name, :sku, :price, :quantity)
  end
end