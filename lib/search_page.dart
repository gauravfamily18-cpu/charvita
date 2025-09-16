import 'package:flutter/material.dart';
import 'places_data.dart';
import 'place_model.dart';
import 'all_places_page.dart';

class SearchPage extends StatefulWidget {
  const SearchPage({super.key});

  @override
  State<SearchPage> createState() => _SearchPageState();
}

class _SearchPageState extends State<SearchPage> {
  String _selectedFilter = "All";

  @override
  Widget build(BuildContext context) {
    final hotels = places.where((p) => p.type == "Hotel").toList();
    final restaurants = places.where((p) => p.type == "Restaurant").toList();
    final hospitals = places.where((p) => p.type == "Hospital").toList();

    return Scaffold(
      appBar: AppBar(title: const Text("Search")),
      body: SingleChildScrollView(
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              _buildSearchField(),
              const SizedBox(height: 16),
              _buildFilterChips(),
              const SizedBox(height: 24),
              if (_selectedFilter == "All" || _selectedFilter == "Hotels")
                _buildSection("Hotels", hotels),
              if (_selectedFilter == "All" || _selectedFilter == "Restaurants")
                _buildSection("Restaurants", restaurants),
              if (_selectedFilter == "All" || _selectedFilter == "Hospitals")
                _buildSection("Hospitals", hospitals),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildSearchField() {
    return TextField(
      decoration: InputDecoration(
        hintText: "Search for places, hotels, hospitals",
        prefixIcon: const Icon(Icons.search),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(30),
          borderSide: BorderSide.none,
        ),
        filled: true,
        fillColor: Colors.grey[200],
      ),
    );
  }

  Widget _buildFilterChips() {
    final filters = ["All", "Hotels", "Restaurants", "Hospitals"];
    return Wrap(
      spacing: 10,
      children: filters.map((f) {
        return ChoiceChip(
          label: Text(f),
          selected: _selectedFilter == f,
          onSelected: (_) => setState(() => _selectedFilter = f),
        );
      }).toList(),
    );
  }

  Widget _buildSection(String type, List<Place> list) {
    final top3 = list.take(3).toList();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(type, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            TextButton(
              onPressed: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(
                    builder: (_) => AllPlacesPage(type: type, places: list),
                  ),
                );
              },
              child: const Text("View All"),
            ),
          ],
        ),
        SizedBox(
          height: 220,
          child: ListView.builder(
            scrollDirection: Axis.horizontal,
            itemCount: top3.length,
            itemBuilder: (context, index) {
              final place = top3[index];
              return _buildCard(place);
            },
          ),
        ),
        const SizedBox(height: 24),
      ],
    );
  }

  Widget _buildCard(Place place) {
    return SizedBox(
      width: 200,
      child: Card(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
        clipBehavior: Clip.antiAlias,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Image.network(
              place.imageUrl,
              height: 100,
              width: double.infinity,
              fit: BoxFit.cover,
              errorBuilder: (context, error, stack) =>
                  const Icon(Icons.image_not_supported, size: 60),
            ),
            Padding(
              padding: const EdgeInsets.all(8),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(place.name, style: const TextStyle(fontWeight: FontWeight.bold), maxLines: 1, overflow: TextOverflow.ellipsis),
                  const SizedBox(height: 4),
                  Text(place.location, style: const TextStyle(fontSize: 12, color: Colors.grey)),
                  Row(
                    children: [
                      const Icon(Icons.star, color: Colors.amber, size: 16),
                      Text(place.rating.toString(), style: const TextStyle(fontSize: 12)),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
