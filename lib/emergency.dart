import 'package:flutter/material.dart';

class EmergencyPage extends StatelessWidget {
  const EmergencyPage({super.key});

  void _showConfirmationDialog(BuildContext context, String service) {
    showDialog(
      context: context,
      builder: (BuildContext context) {
        return AlertDialog(
          title: const Text('Confirm Emergency Call'),
          content: Text('Are you sure you want to call $service?'),
          actions: [
            TextButton(
              child: const Text('Cancel'),
              onPressed: () => Navigator.of(context).pop(),
            ),
            TextButton(
              child: const Text('Call'),
              onPressed: () {
                // TODO: Implement the actual call functionality
                Navigator.of(context).pop();
              },
            ),
          ],
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Emergency')),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          children: [
            const Text(
              'In case of emergency, please select one of the following options:',
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 16),
            ),
            const SizedBox(height: 32),
            EmergencyButton(
              icon: Icons.local_police_outlined,
              label: 'Police',
              onPressed: () => _showConfirmationDialog(context, 'Police'),
            ),
            const SizedBox(height: 16),
            EmergencyButton(
              icon: Icons.local_hospital_outlined,
              label: 'Ambulance',
              onPressed: () => _showConfirmationDialog(context, 'Ambulance'),
            ),
            const SizedBox(height: 16),
            EmergencyButton(
              icon: Icons.fireplace_outlined,
              label: 'Fire Department',
              onPressed: () => _showConfirmationDialog(context, 'Fire Department'),
            ),
          ],
        ),
      ),
    );
  }
}

class EmergencyButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final VoidCallback onPressed;

  const EmergencyButton({
    super.key,
    required this.icon,
    required this.label,
    required this.onPressed,
  });

  @override
  Widget build(BuildContext context) {
    return ElevatedButton.icon(
      icon: Icon(icon, size: 32),
      label: Text(label, style: const TextStyle(fontSize: 20)),
      onPressed: onPressed,
      style: ElevatedButton.styleFrom(
        minimumSize: const Size(double.infinity, 80),
        backgroundColor: Colors.red,
        foregroundColor: Colors.white,
      ),
    );
  }
}
