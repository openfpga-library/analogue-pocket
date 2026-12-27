# frozen_string_literal: true

require 'minitest/autorun'
require 'tmpdir'
require 'yaml'

require_relative '../lib/inventory/inventory_service'

class InventoryServiceTest < Minitest::Test
  def setup
    @directory = Dir.mktmpdir
    @service = Inventory::InventoryService.new(@directory)
    @repository = {
      'name' => 'openfpga.example',
      'owner' => { 'login' => 'Author' },
      'html_url' => 'https://github.com/Author/openfpga.example'
    }
    @release = {
      'date' => Time.utc(2026, 1, 1),
      'download_url' => 'https://example.com/release.zip',
      'core' => { 'metadata' => { 'platform_ids' => ['example'], 'version' => '1.0' } },
      'requires_license' => false
    }
  end

  def teardown
    FileUtils.remove_entry(@directory)
  end

  def test_repository_key_is_case_insensitive_and_unambiguous
    variant = @repository.merge('name' => 'OPENFPGA.EXAMPLE', 'owner' => { 'login' => 'author' })
    other = @repository.merge('name' => 'openfpgaexample')
    key = Inventory::Core.repository_key(@repository)

    assert_equal key, Inventory::Core.repository_key(variant)
    refute_equal key, Inventory::Core.repository_key(other)
    assert_equal 'author/openfpga.example', key
    assert_raises(ArgumentError) { Inventory::Core.repository_key(@repository.merge('name' => '../escape')) }
  end

  def test_repository_is_shared_and_core_round_trips
    %w[author.one author.two].each do |id|
      core = Inventory::Core.new(id, @repository, [@release], { 'patreon' => 'https://example.com' })
      @service.write_core(core)
    end

    assert_equal 1, Dir[File.join(@directory, 'repositories', '**', '*.yml')].length
    summary = YAML.safe_load_file(File.join(@directory, 'cores', 'author.one.yml'), permitted_classes: [Time])
    refute summary.key?('repository')
    assert_equal Inventory::Core.repository_key(@repository), summary['repository_key']
    assert File.file?(File.join(@directory, 'repositories', 'author', 'openfpga.example.yml'))

    loaded = Inventory::InventoryService.new(@directory).core('author.one')
    assert_equal @repository, loaded.repository
    assert_equal [@release], loaded.releases
    assert_equal({ 'patreon' => 'https://example.com' }, loaded.funding)
    assert_equal summary, loaded.to_h
    refute summary.key?('funding')
    repository = YAML.safe_load_file(File.join(@directory, 'repositories', 'author', 'openfpga.example.yml'))
    assert_equal({ 'patreon' => 'https://example.com' }, repository['funding'])
  end

  def test_empty_core_does_not_create_repository_file
    @service.write_core(Inventory::Core.new('author.empty', @repository))

    refute Dir.exist?(File.join(@directory, 'repositories'))
    assert_nil @service.core('author.empty')
  end
end
