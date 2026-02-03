console.log("game.js loaded and executed");

$(document).ready(function () {
    let player = document.title.includes("X") ? "X" : "O";
    let myTurn = player === "X";
    let gameStateUrl = "/game/";

    // Function to get CSRF token from cookies
    function getCSRFToken() {
        let cookieValue = null;
        let name = 'csrftoken';
        if (document.cookie && document.cookie !== '') {
            let cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                let cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }
        return cookieValue;
    }

    // Function to update the game board based on data received from the server
    function updateBoard(gameState) {
        console.log("Entering update board game state");
        for (const [cell, value] of Object.entries(gameState.grid)) {
            const [row, col] = cell.split(",");
            $(`td[data-row="${row}"][data-col="${col}"]`).text(value);
        }
        if (gameState.status !== "P") {
            $("#game-message").text(`${gameState.status} wins!`).show();
            $("#game-board td").off("click");
        }
    }

    // Function to check game state and update board accordingly
    function checkGameState() {
        console.log("Entering check game state");
        $.getJSON(gameStateUrl, function (gameState) {
            console.log("Entering check game state");
            updateBoard(gameState);
            if (gameState.status !== "P") {
                $("#game-message").text(`${gameState.status} wins!`).show();
            } else {
                myTurn = gameState.turn === player;
            }
        }).fail(function() {
            console.log("Error checking game state.");
        });
    }

    // Function to reset the game
    function resetGame() {
        $.ajax({
            type: 'POST',
            url: gameStateUrl,
            data: JSON.stringify({ "reset": true }),
            contentType: 'application/json',
            dataType: 'json',
            success: function (gameState) {
                $("td").text("");
                $("#game-message").hide();
                myTurn = player === "X";
                updateBoard(gameState); // update the board after reset
            },
            error: function (xhr, status, error) {
                console.log(error);
            }
        });
    }

    // Click event handler for game board cells
    $(document).on('click', '#game-board td', function() {
        if (!myTurn) return;
        let row = $(this).data("row");
        let col = $(this).data("col");
        $.ajax({
            type: 'POST',
            url: gameStateUrl,
            data: JSON.stringify({ "move": [row, col], "player": player }),
            contentType: 'application/json',
            dataType: 'json',
            success: function (gameState) {
                updateBoard(gameState);
                if (gameState.status !== "P") {
                    $("#game-message").text(`${gameState.status} wins!`).show();
                } else {
                    myTurn = false;
                }
            },
            error: function (xhr, status, error) {
                console.log(error);
            }
        });
    });

    // Click event handler for game message (reset game)
    $("#game-message").on("click", resetGame);

    // Variables
    let player = document.title.includes("X") ? "X" : "O";
    let myTurn = player === "X";
    let gameStateUrl = "/game/";

    // Initial fetch of the game state when the page loads
    $(document).ready(function () {
        setInterval(checkGameState, 1000);
    });
