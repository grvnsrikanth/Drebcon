import React, { useState, useEffect } from 'react';

const Newandeventscards = () => {
    const [events, setEvents] = useState([]);
    const [eventIndex, setEventIndex] = useState(0);
    const [eventsToShow, setEventsToShow] = useState(6);

    const eventDescriptions = [
        "Computer Hardware Desktops and Notebooks",
        "Innovative Design Solutions for Workspaces",
        "Digital Transformation in Education",
        "AI and Robotics in Healthcare",
        "Cybersecurity Essentials",
        "Quantum Computing - The Future",
    ];

    let lastDate = new Date();

    const generateNextDate = () => {
        const monthName = lastDate.toLocaleDateString("en-US", { month: "long" });
        const daysInMonth = new Date(lastDate.getFullYear(), lastDate.getMonth() + 1, 0).getDate();
        const remainingDaysInMonth = daysInMonth - lastDate.getDate();

        let dateHTML = "";

        if (remainingDaysInMonth < 3) {
            dateHTML = `  
        <div class="event-day">
          <span class="event-month">${monthName}</span>
          <span class="event-day-number">${lastDate.getDate()}</span>
        </div>
      `;
            lastDate.setDate(lastDate.getDate() + 1);
        } else {
            if (Math.random() < 0.5) {
                const rangeEnd = new Date(lastDate);
                rangeEnd.setDate(lastDate.getDate() + Math.floor(Math.random() * 3) + 1);
                dateHTML = `  
          <div class="event-day">
            <span class="event-month">${monthName}</span>
            <span class="event-day-number">${lastDate.getDate()}-${rangeEnd.getDate()}</span>
          </div>
        `;
                lastDate.setDate(rangeEnd.getDate() + 1);
            } else {
                dateHTML = `  
          <div class="event-day">
            <span class="event-month">${monthName}</span>
            <span class="event-day-number">${lastDate.getDate()}</span>
          </div>
        `;
                lastDate.setDate(lastDate.getDate() + 1);
            }
        }

        return dateHTML;
    };

    const getRandomHour = () => {
        const startHour = Math.floor(Math.random() * 8) + 8;
        const endHour = startHour + 2;
        return `${startHour}:00 - ${endHour}:00`;
    };

    const createEventElement = (date, description) => {
        return {
            date: date,
            description: description,
            time: getRandomHour(),
            location: "Online"
        };
    };

    const loadMoreEvents = () => {
        let newEvents = [];
        for (let i = eventIndex; i < eventIndex + 6; i++) {
            if (i >= eventDescriptions.length) break;  // Prevent out of bounds
            const description = eventDescriptions[i % eventDescriptions.length];
            const date = generateNextDate();
            newEvents.push(createEventElement(date, description));
        }
        setEvents([...events, ...newEvents]);
        setEventIndex(eventIndex + 6);
        setEventsToShow(eventsToShow + 6);
    };

    useEffect(() => {
        loadMoreEvents();  // Initially load 6 events
    }, []);

    return (
        <div>
            <div id="events-grid" className="events-grid">
                {events.map((event, index) => (
                    <div key={index} className="event-card">
                        <div dangerouslySetInnerHTML={{ __html: event.date }} />
                        <div className="event-description">{event.description}</div>
                        <div className="event-time-location">
                            
                            {/* <div className="event-time">{event.time}</div>
                            <div className="event-location"><span className="green-dot"></span>{event.location}</div>
                         */}
                        
                        </div>
                    </div>
                ))}
            </div>
          

            <style jsx>{`
                .events-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 20px;
                    padding: 20px;
                    max-width: 1200px;
                    margin: 0 auto;
                }

                .event-card {
                    background-color: #07879d;
                    border: 1px solid #ddd;
                    border-radius: 8px;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                    padding: 15px;
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                }

                .event-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
                }

                .event-day {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    margin-bottom: 10px;
                }

                .event-month {
                    font-size: 14px;
                    color: #edcf39;
                }

                .event-day-number {
                    font-size: 24px;
                    font-weight: bold;
                    color: #333;
                }

                .event-description {
                    font-size: 16px;
                    color: #333;
                    margin-top: 10px;
                }

                .event-time-location {
                    display: flex;
                    justify-content: space-between;
                    margin-top: 15px;
                    font-size: 14px;
                    color: #666;
                }

                .event-time {
                    font-weight: bold;
                }

                .event-location {
                    display: flex;
                    align-items: center;
                }

                .green-dot {
                    width: 8px;
                    height: 8px;
                    background-color: green;
                    border-radius: 50%;
                    margin-right: 5px;
                }

                #load-more {
                    display: block;
                    width: 200px;
                    margin: 40px auto;
                    padding: 10px 20px;
                    font-size: 16px;
                    background-color: #4CAF50;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    text-align: center;
                    transition: background-color 0.3s;
                }

                #load-more:hover {
                    background-color: #45a049;
                }

                @media (max-width: 768px) {
                    .events-grid {
                        grid-template-columns: 1fr 1fr;
                    }
                }

                @media (max-width: 480px) {
                    .events-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </div>
    );
};

export default Newandeventscards;
