# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned Features
- Timer pause/resume functionality
- Countdown display in UI
- Timer state visualization
- Conditional restart based on data
- Multiple timers in single node
- Webhook support for external control

## [1.0.0] - 2024-01-05

### Added
- Initial release of Resettable Timer node
- Timer duration support (milliseconds, seconds, minutes, hours)
- Auto-reset on new input functionality
- Output on start, restart, and complete events
- Countdown information in output
- Preserve last input data option
- Wait for first input option
- Maximum restarts limit
- Minimum wait between restarts (anti-spam)
- Timer mode: one-shot and continuous
- Stop on empty input option
- Input data field configuration
- Comprehensive documentation
- Example workflows:
  - Basic debounce
  - User idle detection
  - Batch processing
  - Notification delay
- Testing scenarios and guidelines

### Features
- Debounce functionality for input streams
- User idle detection
- Batch processing collection
- Notification delay with aggregation
- Rate limiting
- Cool-down periods
- Timer state persistence across executions

### Documentation
- README with installation and usage guide
- TESTING.md with detailed test scenarios
- CONTRIBUTING.md with development guidelines
- Example workflows for common use cases

## Future Releases

### Version 1.1.0 (Planned)
- Timer pause/resume functionality
- Countdown display in UI
- Timer state visualization

### Version 1.2.0 (Planned)
- Conditional restart based on data
- Multiple timers in single node
- Timer presets

### Version 2.0.0 (Planned)
- Webhook support for external timer control
- Timer cancellation on conditions
- Advanced scheduling options
- Timer chaining support
