import Text "mo:core/Text";
import Array "mo:core/Array";
import Time "mo:core/Time";
import List "mo:core/List";

actor {
  type Product = {
    id : Nat;
    name : Text;
    price : Float;
    category : Text;
    description : Text;
  };

  type ContactSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    timestamp : Int;
  };

  let products : [Product] = [
    {
      id = 1;
      name = "Paracetamol 500mg";
      price = 5.99;
      category = "Pain Relief";
      description = "Used to treat mild to moderate pain and fever.";
    },
    {
      id = 2;
      name = "Amoxicillin 250mg";
      price = 12.99;
      category = "Antibiotics";
      description = "Used to treat bacterial infections.";
    },
    {
      id = 3;
      name = "Vitamin C 1000mg";
      price = 8.49;
      category = "Vitamins & Supplements";
      description = "Boosts immune system and overall health.";
    },
    {
      id = 4;
      name = "Ibuprofen 400mg";
      price = 7.99;
      category = "Pain Relief";
      description = "Reduces inflammation, pain, and fever.";
    },
    {
      id = 5;
      name = "Cetirizine 10mg";
      price = 6.49;
      category = "Allergy Relief";
      description = "Relieves allergy symptoms such as sneezing and itching.";
    },
    {
      id = 6;
      name = "Multivitamin";
      price = 15.99;
      category = "Vitamins & Supplements";
      description = "Provides essential vitamins and minerals for daily health.";
    },
  ];

  let contactSubmissions = List.empty<ContactSubmission>();

  public query ({ caller }) func getAllProducts() : async [Product] {
    products;
  };

  public shared ({ caller }) func submitContactMessage(name : Text, email : Text, phone : Text, message : Text) : async () {
    let submission : ContactSubmission = {
      name;
      email;
      phone;
      message;
      timestamp = Time.now();
    };
    contactSubmissions.add(submission);
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.toArray();
  };
};
