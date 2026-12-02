# Adds Communara's two Swift files to the Xcode project's App target, so nobody has to drag them in by hand.
# Runs after `npx cap add ios`. Needs the xcodeproj gem (it comes with CocoaPods; or: gem install xcodeproj).
require 'xcodeproj'

project_path = File.expand_path('../ios/App/App.xcodeproj', __dir__)
project = Xcodeproj::Project.open(project_path)
target = project.targets.find { |t| t.name == 'App' } or abort('No App target in the Xcode project')
group = project.main_group.find_subpath('App', false) or abort('No App group in the Xcode project')

%w[SpeakerVoicePlugin.swift CommunaraViewController.swift].each do |name|
  if group.files.any? { |f| f.path == name }
    puts "   #{name} already in the Xcode project"
    next
  end
  ref = group.new_reference(name)
  target.source_build_phase.add_file_reference(ref)
  puts "   added #{name} to the App target"
end
project.save
