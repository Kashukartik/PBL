import java.util.*;
import java.util.regex.Pattern;

// ---------------- Customer Class ----------------
class Customer {
    private String userName;
    private String email;
    private String password;
    private String address;
    private String contactNumber;
    private final int userId;

    private static Set<String> emails = new HashSet<>();
    private static Random random = new Random();

    public Customer(String userName, String email, String password, String address, String contactNumber) {
        if (userName.length() > 50) throw new IllegalArgumentException("User Name too long!");
        if (address.length() > 100) throw new IllegalArgumentException("Address too long!");
        if (contactNumber.length() != 10) throw new IllegalArgumentException("Contact number must be 10 digits!");
        if (password.length() < 6 || password.length() > 12) throw new IllegalArgumentException("Password must be 6-12 characters!");
        if (!Pattern.matches("^\\S+@\\S+\\.\\S+$", email)) throw new IllegalArgumentException("Invalid email format!");
        if (emails.contains(email)) throw new IllegalArgumentException("Email already exists!");

        this.userName = userName;
        this.email = email;
        this.password = password;
        this.address = address;
        this.contactNumber = contactNumber;
        this.userId = 10000 + random.nextInt(90000);
        emails.add(email);
        System.out.println("Registration successful! Your User ID is " + this.userId);
    }

    public void editProfile(String userName, String address, String contactNumber) {
        if (userName.length() <= 50) this.userName = userName;
        if (address.length() <= 100) this.address = address;
        if (contactNumber.length() == 10) this.contactNumber = contactNumber;
        System.out.println("Your Details updated successfully");
    }

    public boolean changePassword(String oldPassword, String newPassword) {
        if (!this.password.equals(oldPassword)) {
            System.out.println("Incorrect current password!");
            return false;
        }
        if (newPassword.length() < 6 || newPassword.length() > 12) {
            System.out.println("New password must be 6-12 characters!");
            return false;
        }
        this.password = newPassword;
        System.out.println("Password updated successfully!");
        return true;
    }

    public int getUserId() { return userId; }
    public String getEmail() { return email; }
}

// ---------------- Train Class ----------------
class Train {
    private int trainNumber;
    private String trainName;
    private String origin;
    private String destination;
    private String departureTime;
    private String arrivalTime;
    private int seats;

    public Train(int trainNumber, String trainName, String origin, String destination,
                 String departureTime, String arrivalTime, int seats) {
        this.trainNumber = trainNumber;
        this.trainName = trainName;
        this.origin = origin;
        this.destination = destination;
        this.departureTime = departureTime;
        this.arrivalTime = arrivalTime;
        this.seats = seats;
    }

    public int getTrainNumber() { return trainNumber; }
    public String getOrigin() { return origin; }
    public String getDestination() { return destination; }
    public int getAvailableSeats() { return seats; }
    public String getDepartureTime() { return departureTime; }

    public void updateTrain(String trainName, String origin, String destination,
                            String departureTime, String arrivalTime, int seats) {
        this.trainName = trainName;
        this.origin = origin;
        this.destination = destination;
        this.departureTime = departureTime;
        this.arrivalTime = arrivalTime;
        this.seats = seats;
        System.out.println("Train details updated successfully!");
    }

    public void displayInfo() {
        System.out.println("Train No: " + trainNumber + ", Name: " + trainName +
                ", From: " + origin + ", To: " + destination +
                ", Dep: " + departureTime + ", Arr: " + arrivalTime +
                ", Seats: " + seats);
    }

    public void bookSeats(int n) { this.seats -= n; }
    public void cancelSeats(int n) { this.seats += n; }
}

// ---------------- Booking Class ----------------
class Booking {
    private static int bookingCounter = 1000;
    private int bookingId;
    private int customerId;
    private int trainNumber;
    private List<Integer> seatNumbers;
    private String bookingDate;
    private double fare;
    private String status;

    public Booking(int customerId, int trainNumber, List<Integer> seatNumbers, String bookingDate, double fare) {
        this.bookingId = bookingCounter++;
        this.customerId = customerId;
        this.trainNumber = trainNumber;
        this.seatNumbers = seatNumbers;
        this.bookingDate = bookingDate;
        this.fare = fare;
        this.status = "Confirmed";
        System.out.println("Booking Confirmed! Booking ID: " + bookingId);
        System.out.println("Seats: " + seatNumbers + ", Fare: " + fare + ", Status: " + status);
    }

    public int getBookingId() { return bookingId; }
    public int getCustomerId() { return customerId; }
    public String getStatus() { return status; }

    public void cancelBooking() {
        this.status = "Cancelled";
        System.out.println("Booking cancelled successfully! Booking ID: " + bookingId);
    }

    public void displayBooking() {
        System.out.println("Booking ID: " + bookingId + ", Train No: " + trainNumber +
                ", Seats: " + seatNumbers + ", Date: " + bookingDate + ", Fare: " + fare +
                ", Status: " + status);
    }
}

// ---------------- Main System ----------------
public class TrainTicketBookingSystem {
    static List<Customer> customers = new ArrayList<>();
    static List<Train> trains = new ArrayList<>();
    static List<Booking> bookings = new ArrayList<>();
    static Scanner sc = new Scanner(System.in);

    public static void main(String[] args) {
        // Sample Data
        Customer c1 = new Customer("Kartik Singh", "kartik@example.com", "pass123", "Street 12, City", "9876543210");
        customers.add(c1);
        Train t1 = new Train(101, "Express", "Delhi", "Mumbai", "09:00", "21:00", 100);
        Train t2 = new Train(102, "Superfast", "Delhi", "Kolkata", "08:00", "20:00", 120);
        trains.add(t1);
        trains.add(t2);

        // --------------- View Booking History ----------------
        System.out.println("\n--- Booking History for Customer ID " + c1.getUserId() + " ---");
        viewBookingHistory(c1.getUserId());

        // --------------- Sort Trains by Departure ----------------
        System.out.println("\n--- Trains from Delhi to Mumbai sorted by Departure ---");
        sortTrainsByDeparture("Delhi", "Mumbai");

        // --------------- Find Trains with Available Seats ----------------
        System.out.println("\n--- Trains with 50 seats available from Delhi to Mumbai ---");
        findTrainsWithAvailableSeats("Delhi", "Mumbai", 50);

        // --------------- Dynamic Seat Allocation ----------------
        System.out.println("\n--- Dynamic Seat Allocation for 5 passengers ---");
        dynamicSeatAllocation(c1.getUserId(), 101, 5, "2026-01-22", 500);
    }

    // ---------------- View Booking History ----------------
    public static void viewBookingHistory(int customerId) {
        boolean found = false;
        for (Booking b : bookings) {
            if (b.getCustomerId() == customerId) {
                b.displayBooking();
                found = true;
            }
        }
        if (!found) System.out.println("No bookings found or invalid Customer ID!");
    }

    // ---------------- Sort Trains by Departure ----------------
    public static void sortTrainsByDeparture(String origin, String destination) {
        trains.stream()
                .filter(t -> t.getOrigin().equalsIgnoreCase(origin) && t.getDestination().equalsIgnoreCase(destination))
                .sorted(Comparator.comparing(Train::getDepartureTime))
                .forEach(Train::displayInfo);
    }

    // ---------------- Find Trains with Available Seats ----------------
    public static void findTrainsWithAvailableSeats(String origin, String destination, int ticketsNeeded) {
        trains.stream()
                .filter(t -> t.getOrigin().equalsIgnoreCase(origin) && t.getDestination().equalsIgnoreCase(destination))
                .filter(t -> t.getAvailableSeats() >= ticketsNeeded)
                .forEach(Train::displayInfo);
    }

    // ---------------- Dynamic Seat Allocation ----------------
    public static void dynamicSeatAllocation(int customerId, int trainNumber, int passengers, String date, double farePerSeat) {
        if (passengers > 10) {
            System.out.println("Cannot book more than 10 passengers in a group.");
            return;
        }

        Optional<Train> trainOpt = trains.stream().filter(t -> t.getTrainNumber() == trainNumber).findFirst();
        if (!trainOpt.isPresent()) {
            System.out.println("Invalid Train Number!");
            return;
        }
        Train train = trainOpt.get();
        if (train.getAvailableSeats() < passengers) {
            System.out.println("Not enough seats available!");
            return;
        }

        // Simple seat allocation: assign seats sequentially
        List<Integer> allocatedSeats = new ArrayList<>();
        int startSeat = 101 - train.getAvailableSeats() + 1;
        for (int i = 0; i < passengers; i++) allocatedSeats.add(startSeat + i);

        System.out.println("Allocated Seats: " + allocatedSeats);
        System.out.println("Confirm booking? (yes/no)");
        String confirm = sc.nextLine();
        if (confirm.equalsIgnoreCase("yes")) {
            Booking b = new Booking(customerId, trainNumber, allocatedSeats, date, farePerSeat * passengers);
            bookings.add(b);
            train.bookSeats(passengers);
        } else {
            System.out.println("Booking cancelled by user.");
        }
    }
}
