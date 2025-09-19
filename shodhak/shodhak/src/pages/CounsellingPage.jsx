import React, { useState } from "react";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import Divider from "../components/ui/Divider.jsx";
import Modal from "../components/ui/Modal.jsx";

const CounsellingPage = () => {
  const mentors = [
    { id: "m1", name: "Anita Sharma", expertise: "Engineering", exp: 10, rating: 4.8 },
    { id: "m2", name: "Rahul Verma", expertise: "Finance", exp: 8, rating: 4.6 },
    { id: "m3", name: "Sara Thomas", expertise: "Psychology", exp: 6, rating: 4.7 },
  ];
  const [bookings, setBookings] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [joinOpen, setJoinOpen] = useState(false);
  const [toast, setToast] = useState("");

  const timeSlots = ["10:00", "11:00", "14:00", "16:00", "18:00"];

  const openBooking = (m) => {
    setSelectedMentor(m);
    setModalOpen(true);
  };

  const confirmBooking = () => {
    if (!date || !time) return;
    const booking = { id: `${selectedMentor.id}-${date}-${time}`, mentor: selectedMentor, date, time };
    setBookings((b) => [...b, booking]);
    setModalOpen(false);
    setDate("");
    setTime("");
    setToast(`Session booked with ${selectedMentor.name} on ${booking.date} at ${booking.time}`);
    setTimeout(() => setToast(""), 3000);
  };

  return (
    <div className="grid gap-3">
      <h2 className="text-xl font-semibold">One-to-One Counselling</h2>
      {toast && (
        <div className="bg-green-50 text-green-800 p-2 rounded-lg" aria-live="polite">{toast}</div>
      )}

      <Card>
        <h3 className="mt-0 font-semibold">Your Upcoming Sessions</h3>
        {bookings.length === 0 ? (
          <p className="text-[hsl(var(--muted))]">No sessions yet.</p>
        ) : (
          <div className="grid gap-2">
            {bookings.map((b) => (
              <div key={b.id} className="flex items-center justify-between">
                <div>
                  <strong>{b.mentor.name}</strong> • {b.mentor.expertise} • {b.date} {b.time}
                </div>
                <Button onClick={() => setJoinOpen(true)}>Join Call</Button>
              </div>
            ))}
          </div>
        )}
      </Card>

      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {mentors.map((m) => (
          <Card key={m.id}>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-[hsl(var(--primary))] text-white grid place-items-center">
                {m.name[0]}
              </div>
              <div>
                <h3 className="m-0 font-semibold">{m.name}</h3>
                <div className="text-[hsl(var(--muted))]">
                  {m.expertise} • {m.exp} yrs • ⭐ {m.rating}
                </div>
              </div>
            </div>
            <Divider />
            <Button onClick={() => openBooking(m)}>Book a Session</Button>
          </Card>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={`Book with ${selectedMentor?.name || "Mentor"}`}>
        <div className="grid gap-2">
          <label className="flex items-center gap-2">
            <span>Date:</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="border border-[hsl(var(--border))] rounded-lg px-2 py-1" />
          </label>
          <div className="flex gap-2 flex-wrap">
            {timeSlots.map((t) => (
              <Button key={t} variant={time === t ? "primary" : "secondary"} onClick={() => setTime(t)}>
                {t}
              </Button>
            ))}
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirmBooking} disabled={!date || !time}>
              Confirm
            </Button>
          </div>
        </div>
      </Modal>

      <Modal open={joinOpen} onClose={() => setJoinOpen(false)} title="Join Session">
        <p>
          You are about to join the call. Meeting link: {" "}
          <a href="https://zoom.us/j/123456789" target="_blank" rel="noreferrer" className="text-[hsl(var(--primary))] underline">
            https://zoom.us/j/123456789
          </a>
        </p>
        <div className="flex justify-end">
          <Button onClick={() => setJoinOpen(false)}>Close</Button>
        </div>
      </Modal>
    </div>
  );
};

export default CounsellingPage;
