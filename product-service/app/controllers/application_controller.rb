class ApplicationController < ActionController::API
  include Pagy::Method

  rescue_from ActiveRecord::RecordInvalid, with: :render_validation_errors

  rescue_from ActiveRecord::RecordNotFound, with: :render_not_found

  rescue_from StandardError, with: :render_internal_error

  private

  def render_validation_errors(exception)
    render json: {
      success: false,
      message: 'Erro de validação',
      data: nil,
      errors: format_errors(exception.record.errors)
    }, status: :unprocessable_entity
  end

  def render_not_found(exception)
    render json: {
      success: false,
      message: 'Recurso não encontrado',
      data: nil,
      errors: {
        resource: exception.message
      }
    }, status: :not_found
  end

  def render_internal_error(exception)
    Rails.logger.error(exception.full_message)

    render json: {
      success: false,
      message: 'Erro interno do servidor',
      data: nil,
      errors: Rails.env.production? ? nil : {
        type: exception.class.name,
        detail: exception.message
      }
    }, status: :internal_server_error
  end

  def format_errors(errors)
    errors.messages.transform_values(&:first)
  end
end