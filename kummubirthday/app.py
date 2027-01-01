from flask import Flask, render_template, request, jsonify, session, redirect, url_for
from functools import wraps
import os
import secrets
import math

app = Flask(__name__)

app.secret_key = os.environ.get("SECRET_KEY", secrets.token_hex(32))
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD")

# Temporary storage: cleared when server restarts
shared_location = None


@app.route("/")
def home():
    return render_template("welcome.html")


@app.route("/question", methods=["GET", "POST"])
def question():
    error = None

    if request.method == "POST":
        answer = request.form.get("answer", "").strip()

        # Accept both lowercase "b" and uppercase "B"
        if answer.casefold() == "b":
            return redirect(url_for("birthday"))

        error = "Oops! Try again, Kummu 💗"

    return render_template("question.html", error=error)


@app.route("/birthday")
def birthday():
    return render_template("index.html")


@app.route("/dream")
def dream():
    return render_template("dream.html")


@app.route("/share-location", methods=["POST"])
def share_location():
    global shared_location

    data = request.get_json(silent=True)

    if not data:
        return jsonify({"error": "Invalid request"}), 400

    try:
        lat = float(data.get("latitude"))
        lon = float(data.get("longitude"))

        if not math.isfinite(lat) or not math.isfinite(lon):
            raise ValueError()

        if not (-90 <= lat <= 90 and -180 <= lon <= 180):
            raise ValueError()

    except (TypeError, ValueError):
        return jsonify({"error": "Invalid coordinates"}), 400

    shared_location = {
        "latitude": lat,
        "longitude": lon,
        "map_url": f"https://www.google.com/maps?q={lat},{lon}"
    }

    return jsonify({"success": True})


def admin_required(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        if not session.get("admin_logged_in"):
            return redirect(url_for("admin_login"))
        return function(*args, **kwargs)
    return wrapper


@app.route("/admin", methods=["GET", "POST"])
def admin_login():
    if not ADMIN_PASSWORD:
        return "Admin password is not configured.", 503

    if request.method == "POST":
        if request.form.get("password") == ADMIN_PASSWORD:
            session["admin_logged_in"] = True
            return redirect(url_for("admin_page"))

        return "Incorrect password. <a href='/admin'>Try again</a>", 401

    return """
    <h2>Admin Login</h2>
    <form method="POST">
        <input type="password" name="password"
               placeholder="Enter admin password" required>
        <button type="submit">Login</button>
    </form>
    """


@app.route("/admin/location")
@admin_required
def admin_page():
    if not shared_location:
        return "<h2>No location shared yet.</h2>"

    return f"""
    <h2>Shared Location 💗</h2>
    <p>Latitude: {shared_location['latitude']}</p>
    <p>Longitude: {shared_location['longitude']}</p>
    <a href="{shared_location['map_url']}" target="_blank">
        Open Location in Google Maps
    </a>
    <br><br>
    <a href="/admin/logout">Logout</a>
    """


@app.route("/admin/logout")
def admin_logout():
    session.clear()
    return redirect(url_for("admin_login"))


if __name__ == "__main__":
    print("Kummu Website Starting ❤️")
    app.run(debug=True)
