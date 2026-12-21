# frozen_string_literal: true

module Jekyll
  # Post for Jekyll
  class PlatformPage
    LAYOUT = 'platform'
    ANALOGUE_POCKET = 'Analogue Pocket'
    CATEGORIES = 'Categories'

    attr_reader :category, :platform_name, :platform_id

    def initialize(category, platform_name, platform_id)
      # TODO: Remove this in Jekyll 4.1 in favor of 'slugified_categories' - https://jekyllrb.com/docs/permalinks/#placeholders
      @category = category
      @platform_name = platform_name
      @platform_id = platform_id
    end

    def to_markdown
      <<~MARKDOWN
        ---
        layout: #{LAYOUT}
        title: #{@platform_name}
        categories: [#{[ANALOGUE_POCKET, CATEGORIES, @category, @platform_name].map(&:dump).join(', ')}]
        platform: #{@platform_name}
        ---
      MARKDOWN
    end
  end
end
