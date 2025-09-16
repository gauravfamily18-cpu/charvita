import 'package:flutter/material.dart';
import 'place_model.dart';

class AllPlacesPage extends StatelessWidget {
  final String type;
  final List<Place> places;

  const AllPlacesPage({super.key, required this.type, required this.places});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text("All $type in Nashik")),
      body: ListView.builder(
        itemCount: places.length,
        itemBuilder: (context, index) {
          final place = places[index];
          return Card(
            margin: const EdgeInsets.all(8),
            child: ListTile(
              leading: Image.network(
                place.imageUrl,
                width: 60,
                fit: BoxFit.cover,
                errorBuilder: (context, error, stack) =>
                    const Icon(Icons.image_not_supported),
              ),
              title: Text(place.name),
              subtitle: Text("${place.location} • ⭐ ${place.rating}"),
              trailing: const Icon(Icons.arrow_forward_ios, size: 16),
            ),
          );
        },
      ),
    );
  }
}
