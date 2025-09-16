import 'package:flutter/material.dart';

class SettingsPage extends StatefulWidget {
  const SettingsPage({super.key});

  @override
  State<SettingsPage> createState() => _SettingsPageState();
}

class _SettingsPageState extends State<SettingsPage> {
  double _narrationSpeed = 1.0;
  double _textSize = 1.0;
  bool _highContrast = false;
  bool _screenReader = false;
  bool _darkMode = false;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('''Settings''', style: TextStyle(fontWeight: FontWeight.bold)),
        centerTitle: true,
        backgroundColor: Colors.white,
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios, color: Colors.black),
          onPressed: () => Navigator.of(context).pop(),
        ),
      ),
      backgroundColor: Colors.white,
      body: SingleChildScrollView(
        child: Padding(
          padding: const EdgeInsets.all(16.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              _buildSectionTitle('General'),
              _buildGeneralSettings(),
              const SizedBox(height: 24),
              _buildSectionTitle('App Preferences'),
              _buildAppPreferences(),
              const SizedBox(height: 24),
              _buildSectionTitle('Account & Support'),
              _buildAccountSupport(),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildSectionTitle(String title) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8.0),
      child: Text(title, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
    );
  }

  Widget _buildGeneralSettings() {
    return Card(
      elevation: 2,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      child: Column(
        children: [
          _buildSettingItem(icon: Icons.language, title: 'Language & Voice', subtitle: 'English (US)', trailing: const Text('''English (US)''')),
          _buildSliderSetting(title: 'Narration Speed', value: _narrationSpeed, min: 0.5, max: 2.0, divisions: 3, label: '${_narrationSpeed.toStringAsFixed(1)}x', onChanged: (val) => setState(() => _narrationSpeed = val)),
          _buildSliderSetting(title: 'Text Size', value: _textSize, min: 0.8, max: 1.5, divisions: 7, label: '${(_textSize * 100).toInt()}%', onChanged: (val) => setState(() => _textSize = val)),
          _buildSwitchSetting(title: 'High Contrast Mode', subtitle: 'Enhance readability for visual impairment', value: _highContrast, onChanged: (val) => setState(() => _highContrast = val)),
          _buildSwitchSetting(title: 'Screen Reader Support', subtitle: 'Enable compatibility with screen readers', value: _screenReader, onChanged: (val) => setState(() => _screenReader = val)),
        ],
      ),
    );
  }

  Widget _buildAppPreferences() {
    return Card(
      elevation: 2,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      child: Column(
        children: [
          _buildSettingItem(icon: Icons.map_outlined, title: 'Offline Guides & Maps', subtitle: 'Manage downloaded content'),
          _buildSettingItem(icon: Icons.notifications_outlined, title: 'Notifications', subtitle: 'Control alerts and sounds'),
          _buildSwitchSetting(title: 'Dark Mode', subtitle: 'Switch between light and dark themes', value: _darkMode, onChanged: (val) => setState(() => _darkMode = val)),
          _buildSettingItem(icon: Icons.attach_money, title: 'Currency & Units', subtitle: 'Set preferred currency and measurement units'),
          _buildSettingItem(icon: Icons.lock_outline, title: 'PIN/Biometric Lock', subtitle: 'Secure your app with a PIN or fingerprint/face ID'),
          _buildSettingItem(icon: Icons.shield_outlined, title: 'Permissions', subtitle: 'Review app access to device features'),
        ],
      ),
    );
  }

  Widget _buildAccountSupport() {
    return Card(
      elevation: 2,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      child: Column(
        children: [
          _buildSettingItem(icon: Icons.cleaning_services_outlined, title: 'Clear Cache', subtitle: 'Free up storage space'),
          _buildSettingItem(icon: Icons.help_outline, title: 'Help & Support', trailing: const Icon(Icons.arrow_forward_ios), onTap: () => Navigator.pushNamed(context, 'services')),
          _buildSettingItem(icon: Icons.info_outline, title: 'About SafePath Connect', trailing: const Icon(Icons.arrow_forward_ios), onTap: () => Navigator.pushNamed(context, 'about')),
          _buildSettingItem(icon: Icons.delete_outline, title: 'Delete Account', titleColor: Colors.red, onTap: () {}),
        ],
      ),
    );
  }

  Widget _buildSettingItem({required IconData icon, required String title, String? subtitle, Widget? trailing, Color? titleColor, VoidCallback? onTap}) {
    return ListTile(
      leading: Icon(icon),
      title: Text(title, style: TextStyle(color: titleColor)),
      subtitle: subtitle != null ? Text(subtitle) : null,
      trailing: trailing,
      onTap: onTap,
    );
  }

  Widget _buildSliderSetting({required String title, required double value, required double min, required double max, required int divisions, required String label, required ValueChanged<double> onChanged}) {
    return ListTile(
      title: Text(title),
      subtitle: Slider(
        value: value,
        min: min,
        max: max,
        divisions: divisions,
        label: label,
        onChanged: onChanged,
      ),
    );
  }

  Widget _buildSwitchSetting({required String title, required String subtitle, required bool value, required ValueChanged<bool> onChanged}) {
    return SwitchListTile(
      title: Text(title),
      subtitle: Text(subtitle),
      value: value,
      onChanged: onChanged,
    );
  }
}
