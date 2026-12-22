(function () {
  const dateColumnIndex = 4;
  new DataTable("#table-cores", {
    order: [[dateColumnIndex, 'desc']],
    pageLength: 100,
    rowGroup: {
      dataSrc: function (row) {
        const rawDate = row[dateColumnIndex].display;
        const rowDate = moment(rawDate, 'MMM DD, YYYY');
        const today = moment().startOf('day');
        const yesterday = today.clone().subtract(1, 'days');
        const lastWeek = today.clone().subtract(7, 'days');

        if (!rowDate.isValid()) {
          return 'Unknown Date';
        }

        // Define your custom ranges from newest to oldest
        if (rowDate.isSame(today, 'day')) {
          return `Today • ${today.format('MMM DD')}`;
        } else if (rowDate.isSame(yesterday, 'day')) {
          return `Yesterday • ${yesterday.format('MMM DD')}`;
        } else if (rowDate.isAfter(lastWeek)) {
          return `Last Week • ${today.format('MMM DD')} - ${lastWeek.format('MMM DD')}`;
        } else if (rowDate.isSame(today, 'year')) {
          return rowDate.format('MMMM YYYY');
        } else {
          return rowDate.format('YYYY');
        }
      }
    }
  });
})();
