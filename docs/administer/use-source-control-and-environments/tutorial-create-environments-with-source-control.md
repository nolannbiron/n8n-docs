---
title: Tutorial - Create environments with source control
description: How to use n8n's source control feature to create environments.
contentType: tutorial
nodeTitle: 'Tutorial: Create environments with source control'
originalFilePath: source-control-environments/create-environments.md
originalUrl: 'https://docs.n8n.io/source-control-environments/create-environments'
url: >-
  https://docs.n8n.io/administer/use-source-control-and-environments/tutorial-create-environments-with-source-control
layout:
  description:
    visible: false
---

# Tutorial: Create environments with source control <a href="#tutorial-create-environments-with-source-control" id="tutorial-create-environments-with-source-control"></a>

This tutorial walks through the process of setting up environments end-to-end. You'll create two environments: development and production. It uses GitHub as the Git provider. The process is similar for other providers. 

{% hint style="info" %}
**Feature availability**

Environments (Classic) are available on:

- **n8n Cloud:** Enterprise
- **Self-hosted:** Business, Enterprise

Environments (Classic) are available from n8n 1.1.0.

- You must be an n8n instance owner or instance admin to enable and configure source control.
- Instance owners and instance admins can push changes to and pull changes from the connected repository.
- Project admins can push changes to the connected repository. They can't pull changes from the repository.
{% endhint %}

{% hint style="info" %}
**New version available**

These pages cover Environments (Classic). For the new version, see [Environments](../environments/README.md). Environments are available on n8n Cloud Enterprise and self-hosted Enterprise from n8n 2.47.0. Environments are in Preview and may change in future releases. To compare the versions and upgrade an instance, see [Upgrade from Environments (Classic)](../environments/upgrade-from-environments-classic.md).
{% endhint %}


n8n has built its environments feature on top of Git, a version control software. You link an n8n instance to a Git branch, and use a push-pull pattern to move work between environments. You should have some understanding of environments and Git. If you need more information on these topics, refer to:

* [Environments in n8n](work-with-environments.md): the purpose of environments, and how they work in n8n. 
* [Git and n8n](use-git-in-n8n.md): Git concepts and source control in n8n.

## Choose your source control pattern <a href="#choose-your-source-control-pattern" id="choose-your-source-control-pattern"></a>

Before setting up source control and environments, you need to plan your environments, and how they relate to Git branches. n8n supports different [Branch patterns](choose-branching-patterns.md). For environments, you need to choose between two patterns: multi-instance, multi-branch, or multi-instance, single-branch. This tutorial covers both patterns.

{% hint style="info" %}
**Recommendation: don't push and pull to the same n8n instance**

You can push work from an instance to a branch, and pull to the same instance. n8n doesn't recommend this. To reduce the risk of merge conflicts and overwriting work, try to create a process where work goes in one direction: either to Git, or from Git, but not both.
{% endhint %}

### Multiple instances, multiple branches <a href="#multiple-instances-multiple-branches" id="multiple-instances-multiple-branches"></a>

![Development n8n instance linked to a development branch and production instance linked to a production branch](../.gitbook/assets/vc-multi-multi.png)

The advantages of this pattern are:

* An added safety layer to prevent changes getting into your production environment by mistake. You have to do a pull request in GitHub to copy work between environments.
* It supports more than two instances.

The disadvantage is more manual steps to copy work between environments.


### Multiple instances, one branch <a href="#multiple-instances-one-branch" id="multiple-instances-one-branch"></a>

![Development and production n8n instances both connected to the same Git branch](../.gitbook/assets/vc-multi-one.png)

The advantage of this pattern is that work is instantly available to other environments when you push from one instance.

The disadvantages are:

* If you push by mistake, there is a risk the work will make it into your production instance. If you [use a GitHub Action to automate pulls](https://app.gitbook.com/s/nd4xCXTdU07PkJJRhaDG/use-source-control-and-environments/tutorial-create-environments-with-source-control#optional-use-a-github-action-to-automate-pulls) to production, you must either use the multi-instance, multi-branch pattern, or be careful to never push work that you don't want in production.
* Pushing and pulling to the same instance can cause data loss as changes are overridden when performing these actions. You should set up processes to ensure content flows in one direction.

## Set up your repository <a href="#set-up-your-repository" id="set-up-your-repository"></a>

Once you've chosen your pattern, you need to set up your GitHub repository.

{% tabs %}
{% tab title="Multi-branch" %}
1. [Create a new repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository). 
    * Make sure the repository is private, unless you want your workflows, tags, and variable and credential stubs exposed to the internet.
    * Create the new repository with a README so you can immediately create branches. 
1. Create one branch named `production` and another named `development`. Refer to [Creating and deleting branches within your repository](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-and-deleting-branches-within-your-repository) for guidance.
{% endtab %}

{% tab title="Single-branch" %}
[Create a new repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository). 

  * Make sure the repository is private, unless you want your workflows, tags, and variable and credential stubs exposed to the internet.  
  * Create the new repository with a README. This creates the `main` branch, which you'll connect to. 		
{% endtab %}
{% endtabs %}

## Connect your n8n instances to your repository <a href="#connect-your-n8n-instances-to-your-repository" id="connect-your-n8n-instances-to-your-repository"></a>

Create two n8n instances, one for development, one for production. 

### Configure Git in n8n <a href="#configure-git-in-n8n" id="configure-git-in-n8n"></a>

1. Go to **Settings** > **Environments**.
1. Choose your connection method:
	- **SSH**: In **Git repository URL**, enter the SSH URL for your repository (for example, `git@github.com:username/repo.git`).
	- **HTTPS**: In **Git repository URL** enter the HTTPS URL for your repository (for example, `https://github.com/username/repo.git`).
1. Configure authentication based on your connection method:
	- **For SSH**: n8n supports ED25519 and RSA public key algorithms. ED25519 is the default. Select **RSA** under **SSH Key** if your git host requires RSA. Copy the SSH key.
	- **For HTTPS**: Enter your credentials:
		- **Username**: Your Git provider username.
		- **Token**: Your Personal Access Token (PAT) from your Git provider.

### Set up a deploy key <a href="#set-up-a-deploy-key" id="set-up-a-deploy-key"></a>

Set up SSH access by creating a deploy key for the repository using the SSH key from n8n. The key must have write access. Refer to [GitHub | Managing deploy keys](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys) for guidance.

### Connect n8n and configure your instance <a href="#connect-n8n-and-configure-your-instance" id="connect-n8n-and-configure-your-instance"></a>

{% tabs %}
{% tab title="Multi-branch" %}
1. In **Instance settings** > **Environments** in n8n, select **Connect**. n8n connects to your Git repository.
1. Under **Instance settings**, choose which branch you want to use for the current n8n instance. Connect the production branch to the production instance, and the development branch to the development instance.
1. Production instance only: select **Protected instance** to prevent users editing workflows in this instance.
1. Select **Save settings**.
{% endtab %}

{% tab title="Single-branch" %}
1. In **Instance settings** > **Environments** in n8n, select **Connect**. 
  1. Under **Instance settings**, select the main branch.
1. Production instance only: select **Protected instance** to prevent users editing workflows in this instance.
1. Select **Save settings**.
{% endtab %}
{% endtabs %}

## Push work from development <a href="#push-work-from-development" id="push-work-from-development"></a>

In your development instance, create a few workflows, tags, variables, and credentials.


To push work to Git:

1. Select **Push** <img src="../../assets/push-icon.png" alt="Push icon" data-size="line"> in the main menu.
2.  In the **Commit and push changes** modal, select which workflows and data tables you want to push. You can filter by status (new, modified, deleted) and search for items. n8n automatically pushes tags, and variable and credential stubs.

    n8n pushes the current saved version, not the published version, of the workflow. You need to then separately publish versions on the remote server.
3. Enter a commit message. This should be a one sentence description of the changes you're making.
4. Select **Commit and Push**. n8n sends the work to Git, and displays a success message on completion.

## Pull work to production <a href="#pull-work-to-production" id="pull-work-to-production"></a>

Your work is now in GitHub. If you're using a multi-branch setup, it's on the development branch. If you chose the single-branch setup, it's on main.

{% tabs %}
{% tab title="Multi-branch" %}
1. In GitHub, create a pull request to merge development into production.
1. Merge the pull request.
1. In your production instance, select **Pull** <img src="../.gitbook/assets/pull-icon.png" alt="Pull icon" data-size="line"> in the main menu.
{% endtab %}

{% tab title="Single-branch" %}
In your production instance, select **Pull** <img src="../.gitbook/assets/pull-icon.png" alt="Pull icon" data-size="line"> in the main menu.
{% endtab %}
{% endtabs %}

<details>

<summary>View screenshot</summary>

<figure markdown>
	<img src="../../assets/pull-push-menu-closed.png" alt="">
	<figcaption>Pull and push buttons when menu is closed</figcaption>
</figure>

<figure markdown>
	<img src="../../assets/pull-push-menu-open.png" alt="">
	<figcaption>Pull and push buttons when menu is open</figcaption>
</figure>

</details>

### Optional: Use a GitHub Action to automate pulls <a href="#optional-use-a-github-action-to-automate-pulls" id="optional-use-a-github-action-to-automate-pulls"></a>

If you want to avoid logging in to your production instance to pull, you can use a [GitHub Action](https://docs.github.com/en/actions/creating-actions/about-custom-actions) and the [n8n API](https://app.gitbook.com/s/kEx4S6twxP979lboYaa8/n8n-api) to automatically pull every time you push new work to your production or main branch.

A GitHub Action example:

```yaml
name: CI
on:
  # Trigger the workflow on push or pull request events for the "production" branch
  push:
    branches: [ "production" ]
  # Allows you to run this workflow manually from the Actions tab
  workflow_dispatch:
jobs:
  run-pull:
    runs-on: ubuntu-latest
    steps:
      - name: PULL
				# Use GitHub secrets to protect sensitive information
        run: >
          curl --location '${{ secrets.INSTANCE_URL }}/version-control/pull' --header
          'Content-Type: application/json' --header 'X-N8N-API-KEY: ${{ secrets.INSTANCE_API_KEY }}'
```


## Next steps <a href="#next-steps" id="next-steps"></a>

Learn more about:

* [Environments in n8n](work-with-environments.md) and [Git and n8n](use-git-in-n8n.md)
* [Source control patterns](choose-branching-patterns.md)

## Related resources

* [Use source control and environments](./)
* [Understand source control](understand-source-control.md)
* [Work with environments](work-with-environments.md)
* [Use Git in n8n](use-git-in-n8n.md)
* [Choose branching patterns](choose-branching-patterns.md)
* [Set up source control](set-up-source-control.md)
* [Push and pull changes](push-and-pull-changes.md)
* [Compare versions](compare-versions.md)
* [Move work between environments](move-work-between-environments.md)
* [Use environments programmatically with the public API](use-environments-via-api.md)
