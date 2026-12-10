from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.utils.decorators import method_decorator
from django.views import View
from django.views.decorators.csrf import csrf_exempt, csrf_protect

from .notifications import notify_account_holder


# --- CSRF protection left on ---

def update_beneficiary(request):
    notify_account_holder(request.user, "A beneficiary on your account was changed")
    return JsonResponse({"ok": True})


class ChangePhoneView(View):
    def post(self, request):
        return JsonResponse({"ok": True})


close_account_api = ChangePhoneView.as_view()


@method_decorator([login_required], name="dispatch")
class ChangeEmailView(View):
    def post(self, request):
        return JsonResponse({"ok": True})


# --- compliant lookalikes: protection left on ---

@method_decorator([login_required], name="dispatch")  # compliant: list without csrf_exempt
class StatementView(View):
    def get(self, request):
        return JsonResponse({"ok": True})


def update_profile(request):  # compliant: Django's CSRF middleware applies by default
    return JsonResponse({"ok": True})


@csrf_protect  # compliant: explicitly protected
def close_account(request):
    return JsonResponse({"ok": True})


@csrf_exempt  # gad-expect: GAD-015
def update_profile_photo(request):
    return JsonResponse({"ok": True})
