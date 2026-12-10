import bleach
from django.utils.safestring import mark_safe
from flask import render_template_string
from markupsafe import Markup


# --- user text sanitised or escaped ---

def payment_note(note):
    return mark_safe(bleach.clean(note.text))


def dispute_reply(reply):
    return Markup("<p>{}</p>").format(reply.body)


def receipt_page(receipt):
    return render_template_string("<p>Receipt {{ ref }}</p>", ref=receipt.ref)


# --- compliant lookalikes: literals, sanitised values, normal escaping ---

def welcome_banner():
    return mark_safe("<strong>Welcome to NairaPay</strong>")  # compliant: literal


def payment_note_safe(note):
    return mark_safe(bleach.clean(note.text))  # compliant: sanitised


def receipt_page_safe(receipt):
    return render_template_string("<p>Receipt {{ ref }}</p>", ref=receipt.ref)  # compliant: fixed template, escaped value
