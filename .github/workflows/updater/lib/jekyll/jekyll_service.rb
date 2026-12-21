# frozen_string_literal: true

require 'slugify'

module Jekyll
  class JekyllService
    ASSETS_DIRECTORY = 'assets'
    IMAGES_DIRECTORY = 'images'
    DATA_DIRECTORY = '_data'
    CATEGORIES_DIRECTORY = 'categories'

    attr_reader :site_path, :data_path, :images_path, :categories_path

    def initialize(site_path)
      @site_path = site_path
      @data_path = File.join(site_path, DATA_DIRECTORY)
      @images_path = File.join(site_path, ASSETS_DIRECTORY, IMAGES_DIRECTORY)
      @categories_path = File.join(site_path, CATEGORIES_DIRECTORY)
    end

    def create_category_page(category_page)
      category_folder = category_page.category.slugify.to_s
      page_path = File.join(@categories_path, category_folder, 'index.md')
      return if File.exist?(page_path)

      FileUtils.mkdir_p(File.dirname(page_path))
      File.open(page_path, 'w') { |file| file.write(category_page.to_markdown) }
    end

    def create_platform_page(platform_page)
      category_folder = platform_page.category.slugify.to_s
      platform_file = "#{platform_page.platform_id}.md"
      page_path = File.join(@categories_path, category_folder, platform_file)
      return if File.exist?(page_path)

      FileUtils.mkdir_p(File.dirname(page_path))
      File.open(page_path, 'w') { |file| file.write(platform_page.to_markdown) }
    end
  end
end
