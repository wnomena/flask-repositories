#Here all models and database connexion will be established
from sqlalchemy import Column, Integer, String, Text
from sqlalchemy.orm import declarative_base
Base = declarative_base()
class Contact(Base):
    __tablename__ = 'contacts'
    id = Column(Integer,primary_key=True)
    name = Column(String(100), nullable=False)
    email = Column(String(100), nullable=False)
    subject = Column(Text, nullable=False)
    body = Column(Text, nullable=False)