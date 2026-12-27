# frozen_string_literal: true

module Inventory
  # Converts inventory objects into plain hashes, arrays and scalars so they can be written as untagged YAML
  module Serializer
    SCALARS = [NilClass, TrueClass, FalseClass, Numeric, String, Time].freeze

    def self.dump(value)
      case value
      when *SCALARS then value
      when Array then value.map { |item| dump(item) }
      when Hash then value.to_h { |key, item| [key.to_s, dump(item)] }
      else
        value.instance_variables.to_h do |name|
          [name.to_s.delete_prefix('@'), dump(value.instance_variable_get(name))]
        end
      end
    end
  end
end
