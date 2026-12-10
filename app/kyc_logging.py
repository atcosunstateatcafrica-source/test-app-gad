import logging

import structlog

from .security import mask_identifier

log = logging.getLogger(__name__)
logger = structlog.get_logger()


# --- raw BVN, NIN or TIN written to logs (GAD-016) ---

def verify_customer(customer):
    log.info("verifying BVN %s", mask_identifier(customer.bvn))


def record_nin_check(nin, status):
    log.warning("NIN %s check returned %s", mask_identifier(nin), status)


def debug_tax_profile(tin):
    print("tax profile for", mask_identifier(tin))


def audit_kyc(bvn):
    logger.info("kyc.completed", bvn_masked=mask_identifier(bvn))


def onboarding_failed(request):
    logging.error("onboarding failed for %s", mask_identifier(request.customer_nin))


# --- compliant lookalikes: masked, internal reference, or names that only contain the letters ---

def verify_customer_safe(customer):
    log.info("verifying BVN %s", mask_identifier(customer.bvn))  # compliant: masked


def record_nin_check_safe(nin, status):
    log.warning("NIN ending %s returned %s", nin[-4:], status)  # compliant: last 4 digits only


def audit_kyc_safe(kyc_ref):
    logger.info("kyc.completed", kyc_ref=kyc_ref)  # compliant: internal reference


def bvn_flag(customer):
    log.info("bvn verified: %s", customer.bvn_verified)  # compliant: a flag, not the identifier


def greet_officer(martin, latin_name):
    log.info("officer %s (%s)", martin, latin_name)  # compliant: 'martin' and 'latin' are not 'tin'


def cert_status(pinning, nine_digit_mode):
    log.debug("pinning=%s nine_digit_mode=%s", pinning, nine_digit_mode)  # compliant: not 'nin'


def confirm_bvn_saved(request, messages, bvn):
    messages.info(request, f"BVN {bvn} saved")  # compliant: message to the user, not a log


def recheck_customer(customer):
    log.info("re-checking BVN %s", customer.bvn)  # gad-expect: GAD-016
