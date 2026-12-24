(function () {
  const dateColumnIndex = 4;
  new DataTable("#table-cores", {
    order: [[dateColumnIndex, 'desc']],
    pageLength: 100,
    rowGroup: {
      dataSrc: function (row) {
        const rawDate = row[dateColumnIndex]["@data-order"];
        const rowDate = moment.utc(rawDate);
        const today = moment.utc().startOf('day');
        const yesterday = today.clone().subtract(1, 'days');
        const twoDaysAgo = today.clone().subtract(2, 'days');
        const lastWeek = today.clone().subtract(7, 'days');

        if (!rowDate.isValid()) {
          return 'Unknown Date';
        }

        // Define your custom ranges from newest to oldest
        if (rowDate.isSame(today, 'day')) {
          return `Today • ${today.format('MMM DD')}`;
        } else if (rowDate.isSame(yesterday, 'day')) {
          return `Yesterday • ${yesterday.format('MMM DD')}`;
        } else if (rowDate.isAfter(lastWeek, 'day')) {
          return `Last Week • ${lastWeek.format('MMM DD')} - ${twoDaysAgo.format('MMM DD')}`;
        } else if (rowDate.isSame(today, 'year')) {
          return rowDate.format('MMMM YYYY');
        } else {
          return rowDate.format('YYYY');
        }
      }
    }
  });
})();
