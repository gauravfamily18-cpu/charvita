import 'package:flutter/material.dart';
import 'home.dart';
import 'profile.dart';
import 'services.dart';
import 'emergency.dart';
import 'search_page.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'Safety App',
      theme: ThemeData(primarySwatch: Colors.blue),
      home: const HomePage(),
      routes: {
        '/profile': (context) => const ProfilePage(),
        '/services': (context) => const ServicesPage(),
        '/emergency': (context) => const EmergencyPage(),
        '/search': (context) => const SearchPage(),
        '/about': (context) => const ProfilePage(), // Also linking about to profile
      },
    );
  }
}
