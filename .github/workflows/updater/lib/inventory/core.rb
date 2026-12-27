# frozen_string_literal: true

require_relative 'serializer'

module Inventory
  # Represents a core and its releases. Both are stored as plain hashes so they can be written as untagged YAML.
  class Core
    attr_reader :id, :repository, :releases, :funding

    # Mirrors how Jekyll derives the key of a data file from its name
    def self.data_key(id)
      id.gsub(/[^\w\s-]+|(?<=^|\b\s)\s+(?=$|\s?\b)/, '').gsub(/\s+/, '_')
    end

    def self.repository_key(repository)
      owner = repository.fetch('owner').fetch('login')
      name = repository.fetch('name')
      raise ArgumentError, 'Invalid GitHub repository owner' unless owner.match?(/\A[A-Za-z0-9-]+\z/)
      raise ArgumentError, 'Invalid GitHub repository name' unless name.match?(/\A[A-Za-z0-9_.-]+\z/)

      "#{owner}/#{name}".downcase
    end

    def initialize(id, repository, releases = [], funding = nil)
      @id = id
      @repository = Serializer.dump(repository)
      @funding = Serializer.dump(funding)
      @releases = releases
    end

    def funding=(funding)
      @funding = Serializer.dump(funding)
    end

    def key
      Core.data_key(@id)
    end

    def add_release(release)
      release = Serializer.dump(release)
      return if release_exists?(release['download_url'])

      @releases.push(release)
      @releases.sort_by! { |r| r['date'] }
    end

    def release_exists?(download_url)
      @releases.any? { |r| r['download_url'] == download_url }
    end

    def latest_release?(download_url)
      @releases.last&.fetch('download_url') == download_url
    end

    # Core summary for the latest release, so listings don't need to load the release history
    def to_h
      latest = @releases.last
      metadata = latest['core']['metadata']

      {
        'id' => @id,
        'key' => key,
        'repository_key' => Core.repository_key(@repository),
        'funding' => @funding,
        'platform_ids' => metadata['platform_ids'],
        'author' => metadata['author'],
        'shortname' => metadata['shortname'],
        'description' => metadata['description'],
        'version' => metadata['version'],
        'date_release' => metadata['date_release'],
        'date' => latest['date'],
        'download_url' => latest['download_url'],
        'requires_license' => latest['requires_license']
      }
    end
  end
end
