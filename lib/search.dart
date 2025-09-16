
import 'package:flutter/material.dart';

class SearchPage extends StatelessWidget {
  const SearchPage({super.key});

  @override
  Widget build(BuildContext context) {
    return DefaultTabController(
      length: 3,
      child: Scaffold(
        appBar: AppBar(
          title: const Text('Explore Nashik'),
          bottom: const TabBar(
            tabs: [
              Tab(icon: Icon(Icons.restaurant), text: 'Restaurants'),
              Tab(icon: Icon(Icons.hotel), text: 'Hotels'),
              Tab(icon: Icon(Icons.place), text: 'Places'),
            ],
          ),
        ),
        body: const TabBarView(
          children: [
            // I will build these pages out once you provide the data
            Center(child: Text('Top 10 Restaurants')),
            Center(child: Text('Top 10 Hotels')),
            Center(child: Text('Top 10 Places to Visit')),
          ],
        ),
      ),
    );
  }
}
