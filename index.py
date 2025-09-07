from flask import Flask, redirect, render_template,request

app = Flask(__name__)

@app.route("/")
def hello_world():
    return render_template("index.html")
@app.route("/contact", methods=["POST"])
def about():
    print(request.form)
    return redirect("/")