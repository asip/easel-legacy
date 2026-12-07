# frozen_string_literal: true

# Application Controller
class ApplicationController < Vesper::Controller
  include Device::Detect
  include Locale::Detect
  include TimeZone::Cookie::Detect
  include NPlusOne::Query::Detection unless Rails.env.production? || Rails.env.test?
  include PageTransition::Location
  include Account::Authentication
  include Device
  include ::Cookies
  include Api::Session
  include Jwt::Refresh

  protect_from_forgery with: :exception
end
