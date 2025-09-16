import 'package:flutter/material.dart';

class ServicesPage extends StatelessWidget {
  const ServicesPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Services')),
      body: ListView(
        children: const [
          ServiceCategory(title: 'Personal Safety', services: [
            Service(name: 'Safety Tips', icon: Icons.lightbulb_outline),
            Service(name: 'Emergency Contacts', icon: Icons.contact_phone_outlined),
            Service(name: 'Safety Training', icon: Icons.school_outlined),
          ]),
          ServiceCategory(title: 'Community Support', services: [
            Service(name: 'Local Events', icon: Icons.event_outlined),
            Service(name: 'Volunteer', icon: Icons.volunteer_activism_outlined),
            Service(name: 'Report a Concern', icon: Icons.report_problem_outlined),
          ]),
          ServiceCategory(title: 'Health & Wellness', services: [
            Service(name: 'Mental Health', icon: Icons.psychology_outlined),
            Service(name: 'Find a Doctor', icon: Icons.medical_services_outlined),
            Service(name: 'Fitness Classes', icon: Icons.fitness_center_outlined),
          ]),
        ],
      ),
    );
  }
}

class ServiceCategory extends StatelessWidget {
  final String title;
  final List<Service> services;

  const ServiceCategory({super.key, required this.title, required this.services});

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.all(16.0),
      child: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            ...services,
          ],
        ),
      ),
    );
  }
}

class Service extends StatelessWidget {
  final String name;
  final IconData icon;

  const Service({super.key, required this.name, required this.icon});

  @override
  Widget build(BuildContext context) {
    return ListTile(
      leading: Icon(icon, color: Colors.blue),
      title: Text(name),
      trailing: const Icon(Icons.arrow_forward_ios),
      onTap: () {},
    );
  }
}
