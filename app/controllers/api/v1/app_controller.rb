# frozen_string_literal: true

# api controller
class Api::V1::AppController < Vesper::Api::Controller
  include ActionController::Cookies
  include Locale::Detect
  include TimeZone::Cookie::Detect
  include NPlusOne::Query::Detection unless Rails.env.production? || Rails.env.test?
  include Api::Account::Authentication
  include Api::Session
  include Jwt::Refresh
end
