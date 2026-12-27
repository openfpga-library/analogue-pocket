# frozen_string_literal: true

require 'fileutils'
require 'yaml'

require_relative 'core'
require_relative 'source'

module Inventory
  # Repository for interacting with openFPGA core sources
  class InventoryService
    CORES_DIRECTORY = 'cores'
    PLATFORMS_DIRECTORY = 'platforms'
    RELEASES_DIRECTORY = 'releases'
    REPOSITORIES_DIRECTORY = 'repositories'

    SOURCES_FILE = 'sources.yml'

    attr_reader :data_path, :cores_path, :platforms_path, :releases_path, :repositories_path, :cores_cache, :platforms_cache

    def initialize(data_path)
      @data_path = data_path
      @cores_path = File.join(data_path, CORES_DIRECTORY)
      @platforms_path = File.join(data_path, PLATFORMS_DIRECTORY)
      @releases_path = File.join(data_path, RELEASES_DIRECTORY)
      @repositories_path = File.join(data_path, REPOSITORIES_DIRECTORY)
      @cores_cache = {}
      @platforms_cache = {}
    end

    def core(core_id)
      return @cores_cache[core_id] if @cores_cache.key?(core_id)

      core_file = File.join(@cores_path, "#{core_id}.yml")
      return nil unless File.exist?(core_file)

      summary = load_yaml(core_file)
      releases_file = File.join(@releases_path, "#{core_id}.yml")
      releases = File.exist?(releases_file) ? load_yaml(releases_file) : []

      repository = load_yaml(repository_path(summary.fetch('repository_key')))
      funding = repository.delete('funding')
      @cores_cache[core_id] = Core.new(core_id, repository, releases, funding)
    end

    def cores
      core_ids.map { |core_id| core(core_id) }
    end

    def sources
      sources_path = File.join(@data_path, SOURCES_FILE)
      sources = YAML.safe_load_file(sources_path)
      sources.map do |source|
        repository = source['repository']
        contents = source['contents'] || []
        assets = contents.empty? ? source['assets'] || [/\.zip$/] : []
        Source.new(repository, assets, contents)
      end
    end

    def platform(platform_id)
      return @platforms_cache[platform_id] if @platforms_cache.key?(platform_id)

      path = File.join(@platforms_path, "#{platform_id}.yml")
      return nil unless File.exist?(path)

      @platforms_cache[platform_id] = load_yaml(path)
    end

    def write_core(core)
      # A core is only persisted once it has a release
      return if core.releases.empty?

      @cores_cache[core.id] = core
      # Funding is a property of the repository, so it's stored alongside the repository metadata
      repository = core.funding.nil? ? core.repository : core.repository.merge('funding' => core.funding)
      write_yaml(repository_path(Core.repository_key(core.repository)), repository)
      write_yaml(File.join(@cores_path, "#{core.id}.yml"), core.to_h)
      write_yaml(File.join(@releases_path, "#{core.id}.yml"), core.releases)
    end

    def write_platform(platform_id, platform)
      platform = Serializer.dump(platform)
      @platforms_cache[platform_id] = platform
      write_yaml(File.join(@platforms_path, "#{platform_id}.yml"), platform)
    end

    private

    def load_yaml(path)
      YAML.safe_load_file(path, permitted_classes: [Time])
    end

    def write_yaml(path, data)
      FileUtils.mkdir_p(File.dirname(path))
      File.write(path, data.to_yaml)
    end

    def repository_path(repository_key)
      owner, name = repository_key.split('/', 2)
      raise ArgumentError, 'Invalid repository key' unless owner&.match?(/\A[a-z0-9-]+\z/) && name&.match?(/\A[a-z0-9_.-]+\z/)

      File.join(@repositories_path, owner, "#{name}.yml")
    end

    def core_ids
      Dir.children(@cores_path).map { |file_name| File.basename(file_name, '.yml') }
    end
  end
end
