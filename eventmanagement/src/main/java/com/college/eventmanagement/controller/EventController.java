package com.college.eventmanagement.controller;

import com.college.eventmanagement.model.Event;
import com.college.eventmanagement.model.AdminNotification;
import com.college.eventmanagement.model.UserNotification;
import com.college.eventmanagement.repository.AdminNotificationRepository;
import com.college.eventmanagement.repository.AdminRepository;
import com.college.eventmanagement.repository.EventRepository;
import com.college.eventmanagement.repository.UserNotificationRepository;
import com.college.eventmanagement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/events")
public class EventController {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private UserNotificationRepository userNotificationRepository;

    @Autowired
    private AdminNotificationRepository adminNotificationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AdminRepository adminRepository;

    @PostMapping("/create")
    public ResponseEntity<Event> createEvent(@RequestBody Event event) {
        Event savedEvent = eventRepository.save(event);
        
        // Notify all users about the new event
        userRepository.findAll().forEach(user -> {
            UserNotification notification = new UserNotification();
            notification.setUserEmail(user.getEmail());
            notification.setTitle("New Event Posted!");
            notification.setMessage("A new event '" + savedEvent.getTitle() + "' has been announced. Check it out and register!");
            notification.setType("event");
            notification.setTime("Just now");
            notification.setUnread(true);
            notification.setEventId(savedEvent.getId());
            userNotificationRepository.save(notification);
        });

        // Notify all admins about the new event creation in admin-notifications collection
        adminRepository.findAll().forEach(admin -> {
            AdminNotification adminNotif = new AdminNotification();
            adminNotif.setAdminEmail(admin.getEmail());
            adminNotif.setTitle("Event Creation Success");
            adminNotif.setMessage("A new system event '" + savedEvent.getTitle() + "' has been successfully published.");
            adminNotif.setType("system");
            adminNotif.setTime("Just now");
            adminNotif.setUnread(true);
            adminNotif.setEventId(savedEvent.getId());
            adminNotificationRepository.save(adminNotif);
        });
        
        return ResponseEntity.ok(savedEvent);
    }

    @GetMapping("/all")
    public ResponseEntity<java.util.List<Event>> getAllEvents() {
        return ResponseEntity.ok(eventRepository.findAll());
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteEvent(@PathVariable String id) {
        eventRepository.deleteById(id);
        return ResponseEntity.ok("Event deleted successfully");
    }

    @GetMapping("/{id}")
    public ResponseEntity<Event> getEventById(@PathVariable String id) {
        return eventRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<Event> updateEvent(@PathVariable String id, @RequestBody Event eventDetails) {
        return eventRepository.findById(id)
                .map(existingEvent -> {
                    existingEvent.setTitle(eventDetails.getTitle());
                    existingEvent.setDate(eventDetails.getDate());
                    existingEvent.setTime(eventDetails.getTime());
                    existingEvent.setLocation(eventDetails.getLocation());
                    existingEvent.setDescription(eventDetails.getDescription());
                    existingEvent.setCapacity(eventDetails.getCapacity());
                    existingEvent.setStatus(eventDetails.getStatus());
                    existingEvent.setBanner(eventDetails.getBanner());
                    existingEvent.setEventType(eventDetails.getEventType());
                    existingEvent.setPrice(eventDetails.getPrice());
                    return ResponseEntity.ok(eventRepository.save(existingEvent));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
