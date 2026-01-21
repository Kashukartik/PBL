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

    // --------------- Profile Management ----------------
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

    public String getEmail() { return email; }
    public int getUserId() { return userId; }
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

    public int getAvailableSeats() { return seats; }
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
    public String getStatus() { return status; }

    public void cancelBooking() {
        this.status = "Cancelled";
        System.out.println("Booking cancelled successfully! Booking ID: " + bookingId);
    }
}

// ---------------- Main System ----------------
public class TrainTicketBookingSystem {
    static List<Customer> customers = new ArrayList<>();
    static List<Train> trains = new ArrayList<>();
    static List<Booking> bookings = new ArrayList<>();
    static Scanner sc = new Scanner(System.in);

    public static void main(String[] args) {
        // Example usage:

        // Register customers
        Customer c1 = new Customer("Kartik Singh", "kartik@example.com", "pass123", "Street 12, City", "9876543210");
        customers.add(c1);

        // Admin adds trains
        Train t1 = new Train(101, "Express", "Delhi", "Mumbai", "09:00", "21:00", 100);
        Train t2 = new Train(102, "Superfast", "Delhi", "Kolkata", "08:00", "20:00", 120);
        trains.add(t1);
        trains.add(t2);

        // User searches for trains
        System.out.println("Searching trains from Delhi to Mumbai...");
        trains.stream()
                .filter(train -> train.getOrigin().equalsIgnoreCase("Delhi") && train.getDestination().equalsIgnoreCase("Mumbai"))
                .sorted(Comparator.comparingInt(Train::getTrainNumber))
                .forEach(Train::displayInfo);

        // User books tickets
        List<Integer> seats = Arrays.asList(1, 2);
        Booking b1 = new Booking(c1.getUserId(), t1.getTrainNumber(), seats, "2026-01-21", 2000);
        bookings.add(b1);
        t1.bookSeats(seats.size());

        // User cancels ticket
        b1.cancelBooking();
        t1.cancelSeats(seats.size());

        // Profile edit
        c1.editProfile("Kartik S.", "New Street, City", "9876543211");
        c1.changePassword("pass123", "newpass456");
    }
}
