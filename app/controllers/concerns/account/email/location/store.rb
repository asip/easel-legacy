# frozen_string_literal: true

# Account::Email::Location::Store module
module Account::Email::Location::Store
  extend ActiveSupport::Concern
  include PageTransition::Location::Store

  SKIP_ACTION_LIST_FOR_LOCATION = [ :edit ]

  included do
    before_action :store_location, only: SKIP_ACTION_LIST_FOR_LOCATION
  end

  private

  def saved_pages?
    !from&.include?("/account/email/edit")
  end

  def fallback
    profile_path
  end
end
