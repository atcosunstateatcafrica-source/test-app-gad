from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.utils.decorators import method_decorator
from django.views import View
from django.views.decorators.csrf import csrf_exempt, csrf_protect


# --- CSRF protection switched off (GAD-015) ---

@csrf_exempt  # gad-expect: GAD-015
def update_beneficiary(request):  # gad-expect: GAD-020 (no notification)
    return JsonResponse({"ok": True})


@method_decorator(csrf_exempt, name="dispatch")  # gad-expect: GAD-015
class ChangePhoneView(View):
    def post(self, request):
        return JsonResponse({"ok": True})


close_account_api = csrf_exempt(ChangePhoneView.as_view())  # gad-expect: GAD-015


@method_decorator([csrf_exempt, login_required], name="dispatch")  # gad-expect: GAD-015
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
