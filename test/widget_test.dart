import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:myapp/login.dart';

void main() {
  testWidgets('MyLogin widget is present', (WidgetTester tester) async {
    // Build our app and trigger a frame.
    await tester.pumpWidget(const MaterialApp(home: MyLogin()));

    // Verify that MyLogin widget is present.
    expect(find.byType(MyLogin), findsOneWidget);
  });
}
