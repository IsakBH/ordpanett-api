// funksjon for å hente og formatere nåværende dato og tid
export function get_date_and_time() {
    const date = new Date();

    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();
    const hours = date.getHours();
    const minutes = date.getMinutes();

    let seconds = date.getSeconds();
    if (seconds < 10) {
        seconds = "0" + seconds;
    }

    const milliseconds = date.getMilliseconds();

    const current_date_and_time = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${milliseconds}`;
    return current_date_and_time;
}
