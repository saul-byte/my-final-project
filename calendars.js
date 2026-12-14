// Storage/Serialization/Extra Helper-Function
function createCalendar() {
    let created_calendar = JSON.parse(localStorage.getItem("Calendar"));    // load 
    if (created_calendar === null) {
        created_calendar = {};                      // initalizes object
    }
    let calendar_id = Date.now().toString();        // a unique ID for seperating calendar from each other
    created_calendar[calendar_id] = {               // organizes info
        title: "Calendar",                          // registers the universal calendar name
        info: {}                                    // registers the base info
    };
    saveCalendarsInfo(created_calendar);
    return calendar_id;
}

function deleteCalendar(calendar_id) {
    let delete_calendar = JSON.parse(localStorage.getItem("Calendar"));
    if (delete_calendar === null) {
        return;                                                          // nothing to delete, leave alone
    }
    delete delete_calendar[calendar_id];                                 // delete whole calendar
    saveCalendarsInfo(delete_calendar);                                  // delete information inside calendar
}   

function saveCalendarsInfo(calendars) {                                 // save updated calendars
    localStorage.setItem("Calendar", JSON.stringify(calendars));        // serialize to send data to localStorage
}

function getCalendars() {                                               // retrieve saved calendars
    let get_calendar = JSON.parse(localStorage.getItem("Calendar"));    // load it from the storage
    if (get_calendar === null) {
        return {};
    }
    return get_calendar;
}

function timeFormater(timeInfo) {
    // reformat html's HH::MM
    let hours = parseInt(timeInfo.slice(0,2), 10);    // get index 0-2 in a base 10 fashion for time
    let minutes = timeInfo.slice(3,5);                // get index 3-5
    let time_of_day = "AM";

    if(hours >= 12) {
        time_of_day = "PM";
    }
    if(hours > 12) {
        hours -= 12;
    }
    else if(hours === 0) {
        hours = 12;
    }
    return hours + ":" + minutes + " " + time_of_day;   // formatting to be called in main_calendarview
}