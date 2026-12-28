# frozen_string_literal: true

# Users::Registrations::Confirmable module
module Users::Registrations::Confirmable
  extend ActiveSupport::Concern
  include Users::Registrations::ParameterConfiguration
  include ::Confirmable

  SIGN_UP_PARAMS = [ :name, :email, :password, :password_confirmation, :image, :profile, :time_zone, :confirming ]
  ACCOUNT_UPDATE_PARAMS = [ :name, :password, :password_confirmation, :image, :profile, :time_zone, :confirming ]

  protected

  def set_model
    case action_name
    when "new", "edit"
      build_resource if action_name == "new"
      resource.confirming = false
    when "create"
      build_resource(sign_up_params)
    when "update"
      self.resource = resource_class.to_adapter.get!(send(:"current_#{resource_name}").to_key)
    end
  end

  def back_to_form
    return unless params[:commit] == "戻る"

    resource.confirming = false
    # resource.image_derivatives! if resource.image.present?
    render_stream
  end

  # If you have extra params to permit, append them to the sanitizer.
  def configure_sign_up_params
    devise_parameter_sanitizer.permit(:sign_up, keys: SIGN_UP_PARAMS)
  end

  # If you have extra params to permit, append them to the sanitizer.
  def configure_account_update_params
    devise_parameter_sanitizer.permit(:account_update, keys: ACCOUNT_UPDATE_PARAMS)
  end
end
