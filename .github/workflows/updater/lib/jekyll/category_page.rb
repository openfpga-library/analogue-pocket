# frozen_string_literal: true

module Jekyll
  # Post for Jekyll
  class CategoryPage
    LAYOUT = 'category'
    ANALOGUE_POCKET = 'Analogue Pocket'
    CATEGORIES = 'Categories'

    attr_reader :category

    def initialize(category)
      # TODO: Remove this in Jekyll 4.1 in favor of 'slugified_categories' - https://jekyllrb.com/docs/permalinks/#placeholders
      @category = category
    end

    def to_markdown
      <<~MARKDOWN
        ---
        layout: #{LAYOUT}
        title: #{@category}
        categories: [#{[ANALOGUE_POCKET, CATEGORIES, @category].map(&:dump).join(', ')}]
        platform_category: #{@category}
        ---
      MARKDOWN
    end
  end
end
