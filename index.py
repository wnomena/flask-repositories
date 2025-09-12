from flask import Flask, redirect, render_template,request

from sqlalchemy import create_engine,select
from sqlalchemy.orm import sessionmaker
from connexion_and_models.models.models import Contact
app = Flask(__name__)
engine = create_engine('sqlite:///test.db', echo=True)
from connexion_and_models.models.models import Base
conn = engine.connect()
Base.metadata.create_all(conn)
Session = sessionmaker(bind=conn)()
@app.route("/")
def hello_world():
    return render_template("index.html")
@app.route("/contact", methods=["POST"])
def about():
    print(request.form)
    add_contact = Contact(
        name=request.form.get("name"),
        email=request.form.get("mail"),
        subject=request.form.get("subject"),
        body=request.form.get("body")
    )
    print(add_contact)
    Session.add(add_contact)
    Session.commit()
    return redirect("/")

@app.route("/all_contacts")
def all_contacts():
    contacts_query = select(Contact)
    contacts = Session.scalars(contacts_query)
    return {
        "contacts": [
            {
                "id": user.id,
                "name": user.name,
                "email": user.email,
                "subject": user.subject,
                "body": user.body
            }
            for user in contacts
        ]
    }