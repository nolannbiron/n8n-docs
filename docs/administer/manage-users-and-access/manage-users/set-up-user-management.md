---
description: Set up user management on n8n Cloud or on a self-hosted n8n instance.
contentType: howto
nodeTitle: Set up user management
originalFilePath: user-management/cloud-setup.md
originalUrl: 'https://docs.n8n.io/user-management/cloud-setup'
url: 'https://docs.n8n.io/administer/manage-users-and-access/manage-users/set-up-user-management'
layout:
  description:
    visible: false
---

# Set up user management <a href="#set-up-user-management" id="set-up-user-management"></a>

Set up user management to create accounts for the people who work in your n8n instance. The steps depend on whether you use n8n Cloud or self-host n8n.

{% hint style="info" %}
**Feature availability**

User management, including adding and removing users, is available on:

- **n8n Cloud:** Starter, Pro, Enterprise
- **Self-hosted:** Community, Registered Community, Business, Enterprise
{% endhint %}

## Set up user management on n8n Cloud <a href="#set-up-user-management-on-n8n-cloud" id="set-up-user-management-on-n8n-cloud"></a>

{% hint style="warning" %}
**Irreversible upgrade**

Once you upgrade your n8n Cloud instance to an n8n version with user management, you can't downgrade your version.
{% endhint %}

### Step one: In-app setup <a href="#step-one-in-app-setup" id="step-one-in-app-setup"></a>

When you set up user management for the first time, you create an owner account.

1. Open n8n. The app displays a signup screen.
2. Enter your details. Your password must be at least eight characters, including at least one number and one capital letter.
3. Click **Next**. n8n logs you in with your new owner account.

You can now invite other people to your n8n instance.

### Step two: Invite users <a href="#step-two-invite-users" id="step-two-invite-users"></a>


1. Sign in to your n8n instance with an account that has the **Owner** or **Admin** instance role, or a custom instance role with the **Members** > **Manage** permission. On n8n Cloud, if you're in the n8n Cloud console, select **Open instance** on the **Overview** page.
2. Select **Instance settings** at the bottom of the left menu.
3. Select **Users** to go to the **Users** page.
4. Select **Invite**.
5. Enter the new user's email address.
6. Select **Invite user**. n8n sends an email with a link for the new user to join.

## Set up user management on self-hosted n8n <a href="#set-up-user-management-on-self-hosted-n8n" id="set-up-user-management-on-self-hosted-n8n"></a>

Self-hosted instances need extra configuration before you can invite users. Follow [Configure self-hosted n8n for user management](https://app.gitbook.com/s/CVqOCDXNeshWSm0VR543/host-n8n/configure-n8n/user-management) to configure your instance and start inviting users.

## Related resources

* [Manage users](./)
* [Add and remove users](add-and-remove-users.md)
