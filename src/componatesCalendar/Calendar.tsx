import './Calendar.css'
import { useEffect, useState } from "react";
import {
    type EventApi,
    type DateSelectArg,
    type EventClickArg,
    type EventContentArg,
    formatDate,
} from "@fullcalendar/core";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { createEventId } from "./event-utils";

interface DemoAppState {
    weekendsVisible: boolean;
    currentEvents: EventApi[];
}
export default function DemoApp() {
    const [state, setState] = useState<DemoAppState>({
        weekendsVisible: true,
        currentEvents: JSON.parse(
            localStorage.getItem("calendar") ?? "[]",
        ),
    });
    const setLocal = (value: object) => {
        localStorage.setItem("calendar", JSON.stringify(value));
    };
    const handleWeekendsToggle = () => {
        setState({
            ...state,
            weekendsVisible: !state.weekendsVisible,
        });
    };
    useEffect(() => {
        setLocal(state.currentEvents);
    }, [state.currentEvents]);
    const handleDateSelect = (selectInfo: DateSelectArg) => {
        const title = prompt("Please enter a new title for your event");
        const calendarApi = selectInfo.view.calendar;

        calendarApi.unselect(); // clear date selection

        if (title) {
            calendarApi.addEvent({
                id: createEventId(),
                title,
                start: selectInfo.startStr,
                end: selectInfo.endStr,
                allDay: selectInfo.allDay,
            });
        }
    };

    const handleEventClick = (clickInfo: EventClickArg) => {
        if (
            confirm(
                `Are you sure you want to delete the event '${clickInfo.event.title}'`,
            )
        ) {
            clickInfo.event.remove();
        }
    };

    const handleEvents = (events: EventApi[]) => {
        setState({
            ...state,
            currentEvents: events,
        });
    };
    return (
        <div className="demo-app">
            <div className="demo-app-sidebar">
                <div className="demo-app-sidebar-section">
                    <h2>تعليمات</h2>
                    <ul>
                        <li>حدد التواريخ وسيُطلب منك إنشاء حدث جديد</li>
                        <li>اسحب وأفلت وقم بتغيير حجم الأحداث</li>
                        <li>انقر على حدث لحذفه</li>
                    </ul>
                </div>
                <div className="demo-app-sidebar-section">
                    <label>
                        <input
                            type="checkbox"
                            checked={state.weekendsVisible}
                            onChange={handleWeekendsToggle}
                        ></input>
                        تبديل عطلات نهاية الأسبوع
                    </label>
                </div>
                <div className="demo-app-sidebar-section">
                    <h2>جميع الفعاليات ({state.currentEvents.length})</h2>
                    <ul>{state.currentEvents.map(renderSidebarEvent)}</ul>
                </div>
            </div>
            <div className="demo-app-main">
                <FullCalendar
                    plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                    headerToolbar={{
                        left: "prev,next today",
                        center: "title",
                        right: "dayGridMonth,timeGridWeek,timeGridDay",
                    }}
                    initialView="dayGridMonth"
                    editable={true}
                    selectable={true}
                    selectMirror={true}
                    dayMaxEvents={true}
                    weekends={state.weekendsVisible}
                    initialEvents={JSON.parse(
                        localStorage.getItem("calendar") ?? "[]",
                    )} // alternatively, use the `events` setting to fetch from a feed
                    select={handleDateSelect}
                    eventContent={renderEventContent} // custom render function
                    eventClick={handleEventClick}
                    eventsSet={handleEvents} // called after events are initialized/added/changed/removed
                    /* you can update a remote database when these fire:
        eventAdd={function(){}}
        eventChange={function(){}}
        eventRemove={function(){}}
        */
                />
            </div>
        </div>
    );
}

function renderEventContent(eventContent: EventContentArg) {
    return (
        <>
            <b>{eventContent.timeText}</b>
            <i>{eventContent.event.title}</i>
        </>
    );
}

function renderSidebarEvent(event: EventApi) {
    return (
        <li key={event.id}>
            <b>
                {formatDate(event.start!, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                })}
            </b>
            <i>{event.title}</i>
        </li>
    );
}
