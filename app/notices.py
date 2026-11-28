import bleach
from django.utils.safestring import mark_safe
from flask import render_template_string
from markupsafe import Markup


# --- escaping switched off for unsanitised values (GAD-025) ---

def payment_note(note):
    return mark_safe(note.text)  # gad-expect: GAD-025


def dispute_reply(reply):
    return Markup(f"<p>{reply.body}</p>")  # gad-expect: GAD-025


def receipt_page(template_text, receipt):
    return render_template_string(template_text, receipt=receipt)  # gad-expect: GAD-025


# --- compliant lookalikes: literals, sanitised values, normal escaping ---

def welcome_banner():
    return mark_safe("<strong>Welcome to NairaPay</strong>")  # compliant: literal


def payment_note_safe(note):
    return mark_safe(bleach.clean(note.text))  # compliant: sanitised


def receipt_page_safe(receipt):
    return render_template_string("<p>Receipt {{ ref }}</p>", ref=receipt.ref)  # compliant: fixed template, escaped value
