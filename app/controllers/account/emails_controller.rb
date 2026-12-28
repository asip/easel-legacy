# frozen_string_literal: true

# account / Emails Controller
class Account::EmailsController < ApplicationController
  include Account::Email::Location::Store
  include Account::Email::Variables

  def show
    redirect_to edit_account_email_path
  end

  def edit
  end

  def update
    if current_user.update_with_password(form_params)
      bypass_sign_in current_user
      redirect_to location.prev_url(path: edit_account_password_path), notice: "Eメールアドレスを更新しました。"
    else
      render_error_stream
    end
  end
end
